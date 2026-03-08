<?php
require_once __DIR__ . '/../../config/database.php';

$user = requireAdmin($pdo);

$data = json_decode(file_get_contents('php://input'), true);
$complaintId = $data['complaint_id'] ?? 0;
$status = $data['status'] ?? '';

$validStatuses = ['Reported', 'Active', 'In Progress', 'Resolved'];

if (!$complaintId || !in_array($status, $validStatuses)) {
    http_response_code(400);
    echo json_encode(['error' => 'Valid complaint ID and status are required']);
    exit();
}

try {
    $stmt = $pdo->prepare("UPDATE complaints SET status = ? WHERE id = ?");
    $stmt->execute([$status, $complaintId]);
    
    if ($stmt->rowCount() > 0) {
        echo json_encode(['success' => true, 'message' => 'Status updated to ' . $status]);
    } else {
        http_response_code(404);
        echo json_encode(['error' => 'Complaint not found']);
    }
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to update status: ' . $e->getMessage()]);
}
?>
