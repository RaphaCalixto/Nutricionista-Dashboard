<?php
require_once __DIR__ . '/_security.php';

sendSecurityCorsHeaders(['POST', 'OPTIONS']);

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Método não permitido. Use POST.']);
    exit;
}

// Exige chave configurada exclusivamente via variável de ambiente no servidor
$apiKey = getenv('RESEND_API_KEY') ?: '';
if ($apiKey === '') {
    http_response_code(503);
    echo json_encode(['success' => false, 'error' => 'Serviço de e-mail não configurado no servidor.']);
    exit;
}

// Autenticação obrigatória para impedir uso como open relay por terceiros
$authUser = requireAuthenticatedUser();

// Rate-limiting por IP real do socket + usuário autenticado (máx. 5 envios / 10 min)
$clientIp = getSafeClientIp();
$rateKey = hash('sha256', $clientIp . '|' . $authUser['id']);
$rateLimitFile = getPrivateStorageDir() . '/mail_rate_' . $rateKey . '.json';
$rateData = ['count' => 0, 'time' => time()];

if (file_exists($rateLimitFile)) {
    $raw = @file_get_contents($rateLimitFile);
    if ($raw) {
        $parsed = json_decode($raw, true);
        if (is_array($parsed) && isset($parsed['time'], $parsed['count']) && (time() - (int)$parsed['time']) < 600) {
            $rateData = $parsed;
        }
    }
}

if ((int)$rateData['count'] >= 5) {
    http_response_code(429);
    echo json_encode(['success' => false, 'error' => 'Muitas solicitações de e-mail. Aguarde alguns minutos e tente novamente.']);
    exit;
}

$rawInput = file_get_contents('php://input');
$data = json_decode($rawInput, true);

if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Dados JSON inválidos.']);
    exit;
}

// Aceita apenas templates estruturados gerados no servidor (bloqueia HTML arbitrário / phishing)
$template = trim((string)($data['template'] ?? ''));
if ($template !== 'clinical_notification') {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Template de e-mail não suportado.']);
    exit;
}

$targetEmail = strtolower(trim((string)($data['to'] ?? $authUser['email'])));
if (!filter_var($targetEmail, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Formato de e-mail de destinatário inválido.']);
    exit;
}

$safeName = htmlspecialchars(mb_substr(trim((string)($data['recipientName'] ?? 'Paciente')), 0, 120), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$safeTitle = htmlspecialchars(mb_substr(trim((string)($data['title'] ?? 'Atualização do seu plano nutricional')), 0, 140), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$safeMessage = nl2br(htmlspecialchars(mb_substr(trim((string)($data['message'] ?? '')), 0, 2000), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'));

if ($safeMessage === '') {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Mensagem ausente.']);
    exit;
}

$html = <<<HTML
<!DOCTYPE html>
<html lang="pt-BR">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; background:#f8fafc; color:#1e293b; margin:0; padding:24px;">
  <div style="max-width:540px; margin:0 auto; background:#ffffff; border-radius:16px; border:1px solid #e2e8f0; overflow:hidden;">
    <div style="background:#059669; padding:24px; text-align:center; color:#ffffff;">
      <h1 style="margin:0; font-size:20px;">NutriPlan Pro</h1>
      <p style="margin:6px 0 0; font-size:13px; color:#d1fae5;">{$safeTitle}</p>
    </div>
    <div style="padding:28px;">
      <p style="margin:0 0 12px; font-size:16px; font-weight:700;">Olá, {$safeName}!</p>
      <p style="margin:0; font-size:14px; line-height:1.6; color:#334155;">{$safeMessage}</p>
    </div>
    <div style="border-top:1px solid #f1f5f9; padding:16px; text-align:center; font-size:12px; color:#64748b;">
      NutriPlan Pro • pacientenutri.com.br
    </div>
  </div>
</body>
</html>
HTML;

$rateData['count'] = (int)$rateData['count'] + 1;
@file_put_contents($rateLimitFile, json_encode($rateData));

$payload = [
    'from' => 'NutriPlan Pro <suporte@pacientenutri.com.br>',
    'to' => [$targetEmail],
    'reply_to' => 'nutrihealthplan@gmail.com',
    'subject' => 'NutriPlan Pro — ' . strip_tags($safeTitle),
    'html' => $html,
];

$ch = curl_init('https://api.resend.com/emails');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($payload));
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    'Content-Type: application/json',
    'Authorization: Bearer ' . $apiKey,
]);
curl_setopt($ch, CURLOPT_TIMEOUT, 15);
curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, true);

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$curlError = curl_error($ch);
curl_close($ch);

if ($curlError) {
    http_response_code(502);
    echo json_encode(['success' => false, 'error' => 'Falha temporária no serviço de envio de e-mail.']);
    exit;
}

$resData = json_decode((string)$response, true);

if ($httpCode >= 200 && $httpCode < 300) {
    echo json_encode([
        'success' => true,
        'id' => $resData['id'] ?? null,
    ]);
    exit;
}

http_response_code($httpCode ?: 500);
echo json_encode([
    'success' => false,
    'error' => 'Não foi possível enviar o e-mail no momento.',
]);
