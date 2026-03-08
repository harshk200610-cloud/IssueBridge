<?php
require_once __DIR__ . '/../../config/database.php';

$data = json_decode(file_get_contents('php://input'), true);

if (!$data) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid request data']);
    exit();
}

$full_name = trim($data['full_name'] ?? '');
$email = trim($data['email'] ?? '');
$age = intval($data['age'] ?? 0);
$address = trim($data['address'] ?? '');
$password = $data['password'] ?? '';

// Validation
$errors = [];
if (empty($full_name)) $errors[] = 'Full name is required';
if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'Valid email is required';
if ($age < 1 || $age > 120) $errors[] = 'Valid age is required';
if (empty($address)) $errors[] = 'Address is required';
if (strlen($password) < 6) $errors[] = 'Password must be at least 6 characters';

if (!empty($errors)) {
    http_response_code(400);
    echo json_encode(['error' => implode(', ', $errors)]);
    exit();
}

// Check if email exists
$stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
$stmt->execute([$email]);
if ($stmt->fetch()) {
    http_response_code(409);
    echo json_encode(['error' => 'Email already registered']);
    exit();
}

$password_hash = password_hash($password, PASSWORD_DEFAULT);

try {
    $stmt = $pdo->prepare("INSERT INTO users (full_name, email, age, address, password_hash) VALUES (?, ?, ?, ?, ?)");
    $stmt->execute([$full_name, $email, $age, $address, $password_hash]);
    
    echo json_encode(['success' => true, 'message' => 'Account created successfully']);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Registration failed: ' . $e->getMessage()]);
}
?>
