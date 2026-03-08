<?php
require_once __DIR__ . '/../../config/database.php';

$complaintId = $_GET['complaint_id'] ?? 0;

if (!$complaintId) {
    http_response_code(400);
    echo json_encode(['error' => 'Complaint ID is required']);
    exit();
}

try {
    $stmt = $pdo->prepare("SELECT c.*, u.full_name as user_name FROM comments c JOIN users u ON c.user_id = u.id WHERE c.complaint_id = ? ORDER BY c.created_at ASC");
    $stmt->execute([$complaintId]);
    $comments = $stmt->fetchAll();
    
    echo json_encode(['success' => true, 'comments' => $comments]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to fetch comments: ' . $e->getMessage()]);
}
?>
