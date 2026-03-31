<?php
require_once 'config.php';
header('Content-Type: application/json');

$data = json_decode(file_get_contents('php://input'), true);

if (!isset($data['product_id'])) {
    echo json_encode(["error" => "Product ID required"]);
    exit;
}

$product_id = (int)$data['product_id'];

try {
    // Check if already in cart
    $stmt = $pdo->prepare("SELECT id, quantity FROM cart WHERE product_id = ?");
    $stmt->execute([$product_id]);
    $existing = $stmt->fetch();

    if ($existing) {
        $new_qty = $existing['quantity'] + 1;
        $update = $pdo->prepare("UPDATE cart SET quantity = ? WHERE id = ?");
        $update->execute([$new_qty, $existing['id']]);
    } else {
        $insert = $pdo->prepare("INSERT INTO cart (product_id, quantity) VALUES (?, 1)");
        $insert->execute([$product_id]);
    }
    echo json_encode(["success" => true]);
} catch(Exception $e) {
    echo json_encode(["error" => $e->getMessage()]);
}
?>
