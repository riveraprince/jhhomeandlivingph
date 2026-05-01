<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

// Only allow POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed.']);
    exit;
}

// Read and decode JSON body
$data = json_decode(file_get_contents('php://input'), true);

// Sanitize inputs
$name    = htmlspecialchars(trim($data['name']    ?? ''), ENT_QUOTES, 'UTF-8');
$phone   = htmlspecialchars(trim($data['phone']   ?? ''), ENT_QUOTES, 'UTF-8');
$project = htmlspecialchars(trim($data['project'] ?? ''), ENT_QUOTES, 'UTF-8');
$message = htmlspecialchars(trim($data['message'] ?? ''), ENT_QUOTES, 'UTF-8');

// Basic validation
if (empty($name) || empty($phone)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Name and phone number are required.']);
    exit;
}

$to      = 'jhhomeandlivingph@gmail.com';
$subject = "New Project Request from {$name}";

$body  = "You have received a new project inquiry from your website.\n\n";
$body .= "-------------------------------------------\n";
$body .= "Full Name    : {$name}\n";
$body .= "Phone Number : {$phone}\n";
$body .= "Project Type : {$project}\n";
$body .= "-------------------------------------------\n\n";
$body .= "Message:\n{$message}\n\n";
$body .= "-------------------------------------------\n";
$body .= "Sent from JH Home & Living website contact form.\n";

$headers  = "From: noreply@jhhomeandlivingph.com\r\n";
$headers .= "Reply-To: noreply@jhhomeandlivingph.com\r\n";
$headers .= "X-Mailer: PHP/" . phpversion();

$sent = mail($to, $subject, $body, $headers);

if ($sent) {
    echo json_encode(['success' => true, 'message' => 'Your message has been sent! We will get back to you within 24 hours.']);
} else {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Failed to send email. Please try again or contact us directly.']);
}
?>
