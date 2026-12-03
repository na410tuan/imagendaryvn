<?php
/**
 * Order form handler for Imagendary Vietnam.
 * Works on any PHP 7.4+ hosting (Mat Bao, Hostinger, cPanel...).
 *
 * Settings live in order-config.php (copy order-config.example.php and edit it).
 */

declare(strict_types=1);

$config = [
    'to'        => 'hello@imagendary.vn',      // where orders are sent
    'from'      => 'no-reply@imagendary.vn',   // must be an address on your own domain
    'subject'   => 'New order from the website',
    'rate_max'  => 5,                          // max submissions per IP...
    'rate_secs' => 600,                        // ...per this many seconds
];
if (is_file(__DIR__ . '/order-config.php')) {
    $config = array_merge($config, (array) require __DIR__ . '/order-config.php');
}

$wantsJson = isset($_SERVER['HTTP_ACCEPT']) && strpos($_SERVER['HTTP_ACCEPT'], 'application/json') !== false;

function respond(bool $ok, string $message = '', array $errors = [], int $status = 200): void
{
    global $wantsJson;
    if ($wantsJson) {
        http_response_code($status);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['ok' => $ok, 'message' => $message, 'errors' => (object) $errors]);
    } else {
        header('Location: ' . ($ok ? '/thank-you/' : '/order/?error=1'), true, 303);
    }
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(false, 'Method not allowed.', [], 405);
}

$field = static function (string $name, int $max = 500): string {
    $v = isset($_POST[$name]) && is_string($_POST[$name]) ? trim($_POST[$name]) : '';
    return mb_substr($v, 0, $max);
};
$oneLine = static fn(string $v): string => trim(preg_replace('/[\r\n\t]+/', ' ', $v));

// --- Spam checks: silently "succeed" so bots learn nothing.
if ($field('website') !== '') {
    respond(true);
}
$started = (int) $field('started', 20);
if ($started > 0 && (microtime(true) * 1000 - $started) < 3000) {
    respond(true);
}

// --- Rate limit per IP.
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateFile = sys_get_temp_dir() . '/imagendary_rate_' . md5($ip);
$now = time();
$hits = [];
if (is_file($rateFile)) {
    $hits = array_filter(
        (array) json_decode((string) file_get_contents($rateFile), true),
        static fn($t) => is_int($t) && $t > $now - (int) $config['rate_secs']
    );
}
if (count($hits) >= (int) $config['rate_max']) {
    respond(false, 'Too many orders from your connection. Please wait a few minutes.', [], 429);
}

// --- Validate.
$name      = $oneLine($field('name', 120));
$email     = $oneLine($field('email', 160));
$company   = $oneLine($field('company', 160));
$service   = $oneLine($field('service', 60));
$images    = (int) $field('images', 6);
$turn      = $field('turnaround', 10) === 'rush' ? 'Rush' : 'Standard';
$link      = $oneLine($field('files_link', 500));
$notes     = $field('notes', 4000);
$freeTrial = $field('free_trial', 5) === 'yes';

$errors = [];
if ($name === '') $errors['name'] = 'Please enter your name.';
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors['email'] = 'Please enter a valid email address.';
if ($service === '' || !preg_match('/^[a-z0-9-]+$/', $service)) $errors['service'] = 'Please choose a service.';
if ($images < 1 || $images > 5000) $errors['images'] = 'Please enter how many images you are sending.';
if (!filter_var($link, FILTER_VALIDATE_URL) || !preg_match('#^https?://#i', $link)) {
    $errors['files_link'] = 'Please enter a full link starting with https://';
}
if ($errors) {
    respond(false, 'Please check the highlighted fields.', $errors, 422);
}

// --- Send.
$serviceName = ucwords(str_replace('-', ' ', $service));
$body = implode("\n", [
    'New order from the Imagendary Vietnam website',
    str_repeat('-', 44),
    'Name:        ' . $name,
    'Email:       ' . $email,
    'Company:     ' . ($company ?: '-'),
    'Service:     ' . $serviceName,
    'Images:      ' . $images,
    'Turnaround:  ' . $turn,
    'Free trial:  ' . ($freeTrial ? 'Yes' : 'No'),
    'Files:       ' . $link,
    '',
    'Instructions:',
    $notes !== '' ? $notes : '-',
    '',
    str_repeat('-', 44),
    'Sent ' . gmdate('Y-m-d H:i') . ' UTC from ' . $ip,
]);

$subject = $config['subject'] . ': ' . $serviceName . ' (' . $images . ' images)' . ($freeTrial ? ' [FREE TRIAL]' : '');
$headers = [
    'From: Imagendary website <' . $config['from'] . '>',
    'Reply-To: ' . $name . ' <' . $email . '>',
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'X-Mailer: PHP/' . PHP_VERSION,
];

$sent = mail(
    (string) $config['to'],
    '=?UTF-8?B?' . base64_encode($subject) . '?=',
    $body,
    implode("\r\n", $headers),
    '-f' . $config['from']
);

if (!$sent) {
    error_log('[imagendary] order mail() failed for ' . $email);
    respond(false, 'Our mail server did not accept the order.', [], 500);
}

$hits[] = $now;
@file_put_contents($rateFile, json_encode(array_values($hits)), LOCK_EX);

respond(true, 'Order received.');
