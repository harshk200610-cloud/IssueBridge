<?php
require_once __DIR__ . '/../../config/database.php';

$user = requireAdmin($pdo);

$data = json_decode(file_get_contents('php://input'), true);
$complaintId = $data['complaint_id'] ?? 0;

if (!$complaintId) {
    http_response_code(400);
    echo json_encode(['error' => 'Complaint ID is required']);
    exit();
}

try {
    // Delete associated images from filesystem
    $stmt = $pdo->prepare("SELECT image_path FROM complaint_images WHERE complaint_id = ?");
    $stmt->execute([$complaintId]);
    $images = $stmt->fetchAll();
    
    foreach ($images as $img) {
        $filePath = __DIR__ . '/../../' . $img['image_path'];
        if (file_exists($filePath)) {
            unlink($filePath);
        }
    }
    
    // Delete complaint (cascading will handle images, upvotes, comments)
    $stmt = $pdo->prepare("DELETE FROM complaints WHERE id = ?");
    $stmt->execute([$complaintId]);
    
    if ($stmt->rowCount() > 0) {
        echo json_encode(['success' => true, 'message' => 'Complaint deleted successfully']);
    } else {
        http_response_code(404);
        echo json_encode(['error' => 'Complaint not found']);
    }
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to delete complaint: ' . $e->getMessage()]);
}
?>
