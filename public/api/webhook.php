<?php
require_once __DIR__ . '/_security.php';

// Webhook server-to-server (Asaas) — não expõe CORS wildcard para navegadores
header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed. Use POST.']);
    exit;
}

// Segredos lidos exclusivamente de variáveis de ambiente no servidor
$expectedToken = getenv('ASAAS_WEBHOOK_SECRET') ?: '';
if ($expectedToken === '') {
    http_response_code(503);
    echo json_encode(['error' => 'Webhook secret não configurado no servidor.']);
    exit;
}

// Aceita token apenas via header (nunca via query string, evitando vazamento em logs de acesso)
$providedToken = trim((string)($_SERVER['HTTP_ASAAS_ACCESS_TOKEN'] ?? ''));
if ($providedToken === '' || !hash_equals($expectedToken, $providedToken)) {
    http_response_code(401);
    echo json_encode(['error' => 'Acesso não autorizado. Assinatura de autenticação do webhook inválida.']);
    exit;
}

$rawInput = file_get_contents('php://input');
if (empty($rawInput)) {
    http_response_code(400);
    echo json_encode(['error' => 'Payload vazio.']);
    exit;
}

$eventData = json_decode($rawInput, true);
if (!is_array($eventData)) {
    http_response_code(400);
    echo json_encode(['error' => 'JSON inválido.']);
    exit;
}

$privateDir = getPrivateStorageDir();
$logFile = $privateDir . '/webhook_audit.log';
$event = (string)($eventData['event'] ?? 'UNKNOWN');
@file_put_contents($logFile, date('Y-m-d H:i:s') . ' | Evento: ' . preg_replace('/[^A-Z0-9_]/', '', $event) . "\n", FILE_APPEND | LOCK_EX);

if (in_array($event, ['PAYMENT_RECEIVED', 'PAYMENT_CONFIRMED'], true)) {
    $payment = is_array($eventData['payment'] ?? null) ? $eventData['payment'] : [];
    $paymentId = preg_replace('/[^a-zA-Z0-9_-]/', '', (string)($payment['id'] ?? ('pay_' . time())));
    $value = isset($payment['value']) ? (float)$payment['value'] : 0.0;

    $customerEmail = !empty($payment['customerEmail']) ? strtolower(trim((string)$payment['customerEmail'])) : '';
    $customerCpf = '';
    $customerName = '';

    $apiKey = getenv('ASAAS_API_KEY') ?: '';
    if (!empty($payment['customer']) && $apiKey !== '') {
        $ch = curl_init('https://api.asaas.com/v3/customers/' . urlencode((string)$payment['customer']));
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_HTTPHEADER, ['access_token: ' . $apiKey]);
        curl_setopt($ch, CURLOPT_TIMEOUT, 6);
        curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, true);
        $custResp = curl_exec($ch);
        curl_close($ch);

        if ($custResp) {
            $custObj = json_decode($custResp, true);
            if (is_array($custObj)) {
                if (!empty($custObj['email'])) {
                    $customerEmail = strtolower(trim((string)$custObj['email']));
                }
                if (!empty($custObj['cpfCnpj'])) {
                    $customerCpf = preg_replace('/\D/', '', (string)$custObj['cpfCnpj']);
                }
                if (!empty($custObj['name'])) {
                    $customerName = trim((string)$custObj['name']);
                }
            }
        }
    }

    $storageFile = $privateDir . '/confirmed_payments.json';
    $confirmed = [];
    if (file_exists($storageFile)) {
        $confirmed = json_decode((string)@file_get_contents($storageFile), true) ?: [];
    }

    $confirmed[$paymentId] = [
        'id' => $paymentId,
        'email' => $customerEmail,
        'cpf' => $customerCpf,
        'name' => $customerName,
        'value' => $value,
        'status' => 'CONFIRMED',
        'event' => $event,
        'timestamp' => date('c'),
    ];

    @file_put_contents($storageFile, json_encode($confirmed, JSON_PRETTY_PRINT), LOCK_EX);
}

http_response_code(200);
echo json_encode(['received' => true, 'timestamp' => date('c')]);
