<?php
require_once __DIR__ . '/../../config/database.php';

$sort = $_GET['sort'] ?? 'time';
$department = $_GET['department'] ?? '';
$authUser = getAuthUser($pdo);

$query = "SELECT c.*, u.full_name as reporter_name,
    (SELECT COUNT(*) FROM upvotes WHERE complaint_id = c.id) as upvote_count,
    (SELECT COUNT(*) FROM comments WHERE complaint_id = c.id) as comment_count";

if ($authUser) {
    $query .= ", (SELECT COUNT(*) FROM upvotes WHERE complaint_id = c.id AND user_id = ?) as user_upvoted";
}

$query .= " FROM complaints c JOIN users u ON c.user_id = u.id";

$params = [];
if ($authUser) {
    $params[] = $authUser['id'];
}

if (!empty($department)) {
    $query .= " WHERE c.department = ?";
    $params[] = $department;
}

if ($sort === 'department') {
    $query .= " ORDER BY c.department ASC, c.created_at DESC";
} else {
    $query .= " ORDER BY c.created_at DESC";
}

$stmt = $pdo->prepare($query);
$stmt->execute($params);
$complaints = $stmt->fetchAll();

// Attach images to each complaint
foreach ($complaints as &$complaint) {
    $imgStmt = $pdo->prepare("SELECT id, image_path FROM complaint_images WHERE complaint_id = ?");
    $imgStmt->execute([$complaint['id']]);
    $complaint['images'] = $imgStmt->fetchAll();
    $complaint['user_upvoted'] = isset($complaint['user_upvoted']) ? (bool)$complaint['user_upvoted'] : false;
}

echo json_encode(['success' => true, 'complaints' => $complaints]);
?>
