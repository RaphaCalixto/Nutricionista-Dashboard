<?php
/**
 * Shared Security Helpers for NutriPlan Pro PHP API Endpoints
 * - Strict CORS allowlist (Web production + Capacitor Android/iOS native)
 * - Supabase JWT verification (server-side)
 * - Safe client IP extraction & private storage directory outside webroot
 * - PII masking for audit logs
 */

if (basename(__FILE__) === basename($_SERVER['SCRIPT_FILENAME'] ?? '')) {
    http_response_code(403);
    exit;
}

function sendSecurityCorsHeaders(array $allowedMethods = ['POST', 'OPTIONS']): void {
    $allowedOrigins = [
        'https://pacientenutri.com.br',
        'https://www.pacientenutri.com.br',
        'https://localhost',
        'capacitor://localhost',
    ];

    if (getenv('APP_ENV') === 'development') {
        $allowedOrigins[] = 'http://localhost:5173';
        $allowedOrigins[] = 'http://127.0.0.1:5173';
        $allowedOrigins[] = 'http://localhost:3000';
    }

    $httpOrigin = $_SERVER['HTTP_ORIGIN'] ?? '';
    if ($httpOrigin !== '' && in_array($httpOrigin, $allowedOrigins, true)) {
        header("Access-Control-Allow-Origin: $httpOrigin");
        header('Vary: Origin');
    } else {
        header('Access-Control-Allow-Origin: https://pacientenutri.com.br');
        header('Vary: Origin');
    }

    header('Access-Control-Allow-Methods: ' . implode(', ', $allowedMethods));
    header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');
    header('Content-Type: application/json; charset=UTF-8');
    header('X-Content-Type-Options: nosniff');
    header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
    header('Pragma: no-cache');
    header('Expires: 0');
}

function getSafeClientIp(): string {
    // Only trust proxy headers if explicitly enabled in server environment
    if (getenv('TRUST_CLOUDFLARE_PROXY') === '1' && !empty($_SERVER['HTTP_CF_CONNECTING_IP'])) {
        $rawIp = $_SERVER['HTTP_CF_CONNECTING_IP'];
    } else {
        $rawIp = $_SERVER['REMOTE_ADDR'] ?? '127.0.0.1';
    }
    return preg_replace('/[^0-9a-fA-F:.]/', '', explode(',', $rawIp)[0]) ?: '127.0.0.1';
}

function getPrivateStorageDir(): string {
    $candidates = [];
    if (!empty($_SERVER['DOCUMENT_ROOT'])) {
        $candidates[] = dirname(rtrim($_SERVER['DOCUMENT_ROOT'], '/\\')) . '/nutriplan_private';
    }
    $candidates[] = rtrim(sys_get_temp_dir(), '/\\') . '/nutriplan_private';

    foreach ($candidates as $dir) {
        if (!is_dir($dir)) {
            @mkdir($dir, 0700, true);
        }
        if (is_dir($dir) && is_writable($dir)) {
            return $dir;
        }
    }

    return rtrim(sys_get_temp_dir(), '/\\');
}

function maskEmailForLog(string $email): string {
    if ($email === '' || strpos($email, '@') === false) return '***';
    [$local, $domain] = explode('@', $email, 2);
    $prefix = substr($local, 0, 2);
    return $prefix . '***@' . $domain;
}

function maskCpfForLog(string $cpf): string {
    $digits = preg_replace('/\D/', '', $cpf);
    if (strlen($digits) < 4) return '***';
    return '***' . substr($digits, -4);
}

function getBearerToken(): string {
    $authHeader = $_SERVER['HTTP_AUTHORIZATION'] ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? '';
    if ($authHeader === '' && function_exists('apache_request_headers')) {
        $headers = apache_request_headers();
        foreach ($headers as $key => $val) {
            if (strtolower($key) === 'authorization') {
                $authHeader = $val;
                break;
            }
        }
    }
    if (stripos($authHeader, 'Bearer ') === 0) {
        return trim(substr($authHeader, 7));
    }
    return '';
}

/**
 * Validates the incoming Supabase JWT against Supabase Auth (/auth/v1/user).
 * Terminates with HTTP 401 if missing or invalid.
 */
function requireAuthenticatedUser(): array {
    $token = getBearerToken();
    if ($token === '') {
        http_response_code(401);
        echo json_encode(['success' => false, 'paid' => false, 'error' => 'Autenticação obrigatória.']);
        exit;
    }

    $supabaseUrl = rtrim(getenv('SUPABASE_URL') ?: 'https://zpcvxpwkiicnoclrjidb.supabase.co', '/');
    $supabaseAnonKey = getenv('SUPABASE_ANON_KEY') ?: 'sb_publishable_dSIU0aH_K5HssFmQPl5K3g_c0ZaDAvm';

    $ch = curl_init($supabaseUrl . '/auth/v1/user');
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        'apikey: ' . $supabaseAnonKey,
        'Authorization: Bearer ' . $token,
        'Accept: application/json',
    ]);
    curl_setopt($ch, CURLOPT_TIMEOUT, 8);
    curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, true);

    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    if ($httpCode !== 200 || !$response) {
        http_response_code(401);
        echo json_encode(['success' => false, 'paid' => false, 'error' => 'Sessão inválida ou expirada. Faça login novamente.']);
        exit;
    }

    $user = json_decode($response, true);
    if (!is_array($user) || empty($user['id']) || empty($user['email'])) {
        http_response_code(401);
        echo json_encode(['success' => false, 'paid' => false, 'error' => 'Token de usuário inválido.']);
        exit;
    }

    return [
        'id' => (string)$user['id'],
        'email' => strtolower(trim((string)$user['email'])),
    ];
}
