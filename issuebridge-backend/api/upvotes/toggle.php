<?php
require_once __DIR__ . '/../../config/database.php';

$user = requireAuth($pdo);

$data = json_decode(file_get_contents('php://input'), true);
$complaintId = $data['complaint_id'] ?? 0;

if (!$complaintId) {
    http_response_code(400);
    echo json_encode(['error' => 'Complaint ID is required']);
    exit();
}

try {
    // Check if already upvoted
    $stmt = $pdo->prepare("SELECT id FROM upvotes WHERE complaint_id = ? AND user_id = ?");
    $stmt->execute([$complaintId, $user['id']]);
    $existing = $stmt->fetch();
    
    if ($existing) {
        // Remove upvote
        $stmt = $pdo->prepare("DELETE FROM upvotes WHERE id = ?");
        $stmt->execute([$existing['id']]);
        $action = 'removed';
    } else {
        // Add upvote
        $stmt = $pdo->prepare("INSERT INTO upvotes (complaint_id, user_id) VALUES (?, ?)");
        $stmt->execute([$complaintId, $user['id']]);
        $action = 'added';
    }
    
    // Get new count
    $stmt = $pdo->prepare("SELECT COUNT(*) as count FROM upvotes WHERE complaint_id = ?");
    $stmt->execute([$complaintId]);
    $count = $stmt->fetch()['count'];
    
    echo json_encode(['success' => true, 'action' => $action, 'upvote_count' => (int)$count]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to toggle upvote: ' . $e->getMessage()]);
}
?>
