<?php
require_once __DIR__ . '/_security.php';

sendSecurityCorsHeaders(['GET', 'POST', 'OPTIONS']);

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Exige chave da API Asaas exclusivamente via variável de ambiente
$apiKey = getenv('ASAAS_API_KEY') ?: '';
if ($apiKey === '') {
    http_response_code(503);
    echo json_encode(['paid' => false, 'message' => 'Integração de pagamento não configurada no servidor.']);
    exit;
}

// Exige usuário autenticado — usa o e-mail verificado do JWT como base primária
$authUser = requireAuthenticatedUser();
$verifiedEmail = $authUser['email'];

// Parâmetros opcionais do próprio usuário (CPF ou payment_id) — busca por nome solto foi removida por segurança
$payerEmail = isset($_GET['payer_email']) ? strtolower(trim((string)$_GET['payer_email'])) : '';
$cpf = isset($_GET['cpf']) ? preg_replace('/\D/', '', (string)$_GET['cpf']) : '';
$paymentId = isset($_GET['payment_id']) ? preg_replace('/[^a-zA-Z0-9_-]/', '', (string)$_GET['payment_id']) : '';

function requestAsaas(string $endpoint, string $apiKey): ?array {
    $url = 'https://api.asaas.com/v3/' . $endpoint;
    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        'access_token: ' . $apiKey,
        'User-Agent: NutriPlanPro-Verification/3.0',
    ]);
    curl_setopt($ch, CURLOPT_TIMEOUT, 12);
    curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, true);
    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    if ($httpCode >= 200 && $httpCode < 300 && $response) {
        $decoded = json_decode($response, true);
        return is_array($decoded) ? $decoded : null;
    }
    return null;
}

function returnSuccess(string $plan, string $paymentId, float $val, string $status): void {
    echo json_encode([
        'paid' => true,
        'plan' => $plan,
        'paymentId' => $paymentId,
        'value' => $val,
        'status' => $status,
    ]);
    exit;
}

function checkCustomerCharges(string $customerId, string $apiKey): void {
    $payData = requestAsaas('payments?customer=' . urlencode($customerId) . '&status=RECEIVED,CONFIRMED', $apiKey);
    if ($payData && !empty($payData['data'])) {
        $latest = $payData['data'][0];
        $val = isset($latest['value']) ? (float)$latest['value'] : 0.0;
        $plan = ($val > 50.0) ? 'annual' : 'monthly';
        returnSuccess($plan, (string)$latest['id'], $val, (string)$latest['status']);
    }

    $subData = requestAsaas('subscriptions?customer=' . urlencode($customerId) . '&status=ACTIVE', $apiKey);
    if ($subData && !empty($subData['data'])) {
        $latest = $subData['data'][0];
        $val = isset($latest['value']) ? (float)$latest['value'] : 0.0;
        $cycle = strtolower((string)($latest['cycle'] ?? ''));
        $plan = ($cycle === 'yearly' || $val > 50.0) ? 'annual' : 'monthly';
        returnSuccess($plan, (string)$latest['id'], $val, 'ACTIVE');
    }
}

$allowedEmails = array_values(array_filter(array_unique([
    $verifiedEmail,
    filter_var($payerEmail, FILTER_VALIDATE_EMAIL) ? $payerEmail : '',
])));

// 1. Consulta por payment_id validando correspondência com o cliente (e-mail ou CPF)
if ($paymentId !== '') {
    $res = requestAsaas('payments/' . urlencode($paymentId), $apiKey);
    if ($res && isset($res['status']) && in_array($res['status'], ['RECEIVED', 'CONFIRMED'], true) && !empty($res['customer'])) {
        $cust = requestAsaas('customers/' . urlencode((string)$res['customer']), $apiKey);
        $cEmail = strtolower(trim((string)($cust['email'] ?? '')));
        $cCpf = preg_replace('/\D/', '', (string)($cust['cpfCnpj'] ?? ''));

        $emailMatches = $cEmail !== '' && in_array($cEmail, $allowedEmails, true);
        $cpfMatches = $cpf !== '' && strlen($cpf) >= 11 && $cCpf === $cpf;

        if ($emailMatches || $cpfMatches) {
            $val = isset($res['value']) ? (float)$res['value'] : 0.0;
            returnSuccess($val > 50.0 ? 'annual' : 'monthly', (string)$res['id'], $val, (string)$res['status']);
        }
    }
}

// 2. Cache privado de webhooks confirmados (armazenado fora da pasta pública)
$storageFile = getPrivateStorageDir() . '/confirmed_payments.json';
if (file_exists($storageFile)) {
    $confirmed = json_decode((string)@file_get_contents($storageFile), true) ?: [];
    foreach ($confirmed as $pid => $data) {
        $cEmail = strtolower(trim((string)($data['email'] ?? '')));
        $cCpf = preg_replace('/\D/', '', (string)($data['cpf'] ?? ''));

        $matchEmail = $cEmail !== '' && in_array($cEmail, $allowedEmails, true);
        $matchCpf = $cpf !== '' && strlen($cpf) >= 11 && $cCpf === $cpf;

        if ($matchEmail || $matchCpf) {
            $val = (float)($data['value'] ?? 0);
            returnSuccess($val > 50.0 ? 'annual' : 'monthly', (string)$pid, $val, 'CONFIRMED');
        }
    }
}

// 3. Consulta por e-mail autenticado (e e-mail do pagador, se informado)
foreach ($allowedEmails as $targetEmail) {
    $custData = requestAsaas('customers?email=' . urlencode($targetEmail), $apiKey);
    if ($custData && !empty($custData['data'])) {
        foreach ($custData['data'] as $cust) {
            checkCustomerCharges((string)$cust['id'], $apiKey);
        }
    }
}

// 4. Consulta por CPF exato (11 ou 14 dígitos)
if (strlen($cpf) === 11 || strlen($cpf) === 14) {
    $custData = requestAsaas('customers?cpfCnpj=' . urlencode($cpf), $apiKey);
    if ($custData && !empty($custData['data'])) {
        foreach ($custData['data'] as $cust) {
            checkCustomerCharges((string)$cust['id'], $apiKey);
        }
    }
}

echo json_encode([
    'paid' => false,
    'message' => 'Nenhum pagamento confirmado foi localizado no Asaas para esta conta.',
]);
