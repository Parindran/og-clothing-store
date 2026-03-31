<?php
require_once 'config.php';
header('Content-Type: application/json');

$data = json_decode(file_get_contents('php://input'), true);

if (!isset($data['cart_id'])) {
    echo json_encode(["error" => "Cart ID required"]);
    exit;
}

$cart_id = (int)$data['cart_id'];

try {
    $stmt = $pdo->prepare("DELETE FROM cart WHERE id = ?");
    $stmt->execute([$cart_id]);
    echo json_encode(["success" => true]);
} catch(Exception $e) {
    echo json_encode(["error" => $e->getMessage()]);
}
?>
