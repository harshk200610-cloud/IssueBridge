<?php
require_once __DIR__ . '/../../config/database.php';

$user = requireAuth($pdo);

$data = json_decode(file_get_contents('php://input'), true);
$complaintId = $data['complaint_id'] ?? 0;
$content = trim($data['content'] ?? '');

if (!$complaintId || empty($content)) {
    http_response_code(400);
    echo json_encode(['error' => 'Complaint ID and comment content are required']);
    exit();
}

try {
    $stmt = $pdo->prepare("INSERT INTO comments (complaint_id, user_id, content) VALUES (?, ?, ?)");
    $stmt->execute([$complaintId, $user['id'], $content]);
    
    echo json_encode([
        'success' => true,
        'comment' => [
            'id' => $pdo->lastInsertId(),
            'complaint_id' => $complaintId,
            'user_id' => $user['id'],
            'user_name' => $user['full_name'],
            'content' => $content,
            'created_at' => date('Y-m-d H:i:s')
        ]
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to add comment: ' . $e->getMessage()]);
}
?>
