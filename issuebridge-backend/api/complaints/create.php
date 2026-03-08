<?php
require_once __DIR__ . '/../../config/database.php';

$user = requireAuth($pdo);

// Handle file uploads
$uploadDir = __DIR__ . '/../../uploads/';
if (!is_dir($uploadDir)) {
    mkdir($uploadDir, 0755, true);
}

$department = $_POST['department'] ?? '';
$latitude = $_POST['latitude'] ?? null;
$longitude = $_POST['longitude'] ?? null;
$location_text = $_POST['location_text'] ?? '';
$description = $_POST['description'] ?? '';

// Validation
$errors = [];
$validDepts = ['Road & Development','Sewage','Water Supply','Electricity','Sanitation','Public Transport','Parks & Recreation','Other'];
if (!in_array($department, $validDepts)) $errors[] = 'Invalid department';
if (empty($description)) $errors[] = 'Description is required';
if (empty($location_text)) $errors[] = 'Location is required';

if (!empty($errors)) {
    http_response_code(400);
    echo json_encode(['error' => implode(', ', $errors)]);
    exit();
}

try {
    $pdo->beginTransaction();
    
    // Insert complaint
    $stmt = $pdo->prepare("INSERT INTO complaints (user_id, department, latitude, longitude, location_text, description) VALUES (?, ?, ?, ?, ?, ?)");
    $stmt->execute([$user['id'], $department, $latitude, $longitude, $location_text, $description]);
    $complaintId = $pdo->lastInsertId();
    
    // Handle image uploads
    if (isset($_FILES['images'])) {
        $files = $_FILES['images'];
        $fileCount = is_array($files['name']) ? count($files['name']) : 1;
        
        for ($i = 0; $i < $fileCount; $i++) {
            $tmpName = is_array($files['tmp_name']) ? $files['tmp_name'][$i] : $files['tmp_name'];
            $origName = is_array($files['name']) ? $files['name'][$i] : $files['name'];
            $error = is_array($files['error']) ? $files['error'][$i] : $files['error'];
            
            if ($error === UPLOAD_ERR_OK) {
                $ext = pathinfo($origName, PATHINFO_EXTENSION);
                $newName = uniqid('img_') . '.' . $ext;
                $destPath = $uploadDir . $newName;
                
                if (move_uploaded_file($tmpName, $destPath)) {
                    $stmt = $pdo->prepare("INSERT INTO complaint_images (complaint_id, image_path) VALUES (?, ?)");
                    $stmt->execute([$complaintId, 'uploads/' . $newName]);
                }
            }
        }
    }
    
    $pdo->commit();
    
    echo json_encode(['success' => true, 'message' => 'Complaint successfully registered', 'complaint_id' => $complaintId]);
} catch (PDOException $e) {
    $pdo->rollBack();
    http_response_code(500);
    echo json_encode(['error' => 'Failed to create complaint: ' . $e->getMessage()]);
}
?>
