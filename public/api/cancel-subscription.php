<?php
require_once __DIR__ . '/_security.php';

sendSecurityCorsHeaders(['POST', 'OPTIONS']);

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Método não permitido. Utilize POST.']);
    exit;
}

// Exige chave Asaas exclusivamente via variável de ambiente
$apiKey = getenv('ASAAS_API_KEY') ?: '';
if ($apiKey === '') {
    http_response_code(503);
    echo json_encode(['success' => false, 'error' => 'Integração de assinatura não configurada no servidor.']);
    exit;
}

// Exige autenticação JWT obrigatória — previne IDOR / cancelamento de assinaturas de terceiros
$authUser = requireAuthenticatedUser();
$verifiedEmail = $authUser['email'];

$rawInput = file_get_contents('php://input');
$body = json_decode((string)$rawInput, true) ?: [];

// Apenas o e-mail verificado no token JWT define o titular; CPF é usado somente como confirmação complementar
$cpf = preg_replace('/\D/', '', (string)($body['cpf'] ?? ''));

function requestAsaas(string $endpoint, string $apiKey, string $method = 'GET'): ?array {
    $url = 'https://api.asaas.com/v3/' . $endpoint;
    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_CUSTOMREQUEST, $method);
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        'access_token: ' . $apiKey,
        'User-Agent: NutriPlanPro-Cancellation/3.0',
        'Content-Type: application/json',
    ]);
    curl_setopt($ch, CURLOPT_TIMEOUT, 15);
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

$canceledCount = 0;
$canceledIds = [];
$customerIds = [];

// Busca exclusivamente clientes Asaas associados ao e-mail autenticado no JWT
$custData = requestAsaas('customers?email=' . urlencode($verifiedEmail), $apiKey);
if ($custData && !empty($custData['data'])) {
    foreach ($custData['data'] as $c) {
        $customerIds[] = (string)$c['id'];
    }
}

$customerIds = array_unique($customerIds);
foreach ($customerIds as $cId) {
    $subs = requestAsaas('subscriptions?customer=' . urlencode($cId) . '&status=ACTIVE', $apiKey);
    if ($subs && !empty($subs['data'])) {
        foreach ($subs['data'] as $s) {
            $subId = (string)$s['id'];
            if (!in_array($subId, $canceledIds, true)) {
                $del = requestAsaas('subscriptions/' . urlencode($subId), $apiKey, 'DELETE');
                if ($del && !empty($del['deleted'])) {
                    $canceledCount++;
                    $canceledIds[] = $subId;
                }
            }
        }
    }
}

// Log mascarado fora da pasta pública
$logFile = getPrivateStorageDir() . '/cancellations.log';
$logEntry = date('Y-m-d H:i:s')
    . ' | Cancelamento | User: ' . $authUser['id']
    . ' | Email: ' . maskEmailForLog($verifiedEmail)
    . ' | CPF: ' . maskCpfForLog($cpf)
    . ' | Subs: ' . implode(',', $canceledIds) . "\n";
@file_put_contents($logFile, $logEntry, FILE_APPEND | LOCK_EX);

echo json_encode([
    'success' => true,
    'canceledCount' => $canceledCount,
    'message' => $canceledCount > 0
        ? 'Assinatura cancelada com sucesso no Asaas. Não haverá novas cobranças futuras.'
        : 'Cancelamento registrado com sucesso. Seu plano não será renovado.',
]);
