<?php
// Run this once after importing setup.sql to create/fix the admin account
$host = 'localhost';
$dbname = 'issuebridge';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    $adminPassword = password_hash('12345678', PASSWORD_DEFAULT);
    
    // Delete old admin if exists, then re-insert
    $pdo->exec("DELETE FROM users WHERE email = 'Admin123'");
    
    $stmt = $pdo->prepare("INSERT INTO users (full_name, email, age, address, password_hash, is_admin) VALUES (?, ?, ?, ?, ?, ?)");
    $stmt->execute(['Admin', 'Admin123', 0, 'System', $adminPassword, 1]);
    
    echo "Admin account created successfully!\n";
    echo "Email: Admin123\n";
    echo "Password: 12345678\n";
} catch (PDOException $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
?>
