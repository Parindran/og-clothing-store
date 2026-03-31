<?php
require_once 'config.php';
header('Content-Type: application/json');

$data = json_decode(file_get_contents('php://input'), true);

if (!isset($data['cart_id']) || !isset($data['action'])) {
    echo json_encode(["error" => "Invalid parameters"]);
    exit;
}

$cart_id = (int)$data['cart_id'];
$action = $data['action']; // 'increase' or 'decrease'

try {
    $stmt = $pdo->prepare("SELECT quantity FROM cart WHERE id = ?");
    $stmt->execute([$cart_id]);
    $item = $stmt->fetch();
    
    if (!$item) {
        echo json_encode(["error" => "Item not found in cart"]);
        exit;
    }
    
    $new_qty = $item['quantity'];
    if ($action === 'increase') {
        $new_qty++;
    } else if ($action === 'decrease') {
        $new_qty--;
    }
    
    if ($new_qty <= 0) {
        $del = $pdo->prepare("DELETE FROM cart WHERE id = ?");
        $del->execute([$cart_id]);
    } else {
        $update = $pdo->prepare("UPDATE cart SET quantity = ? WHERE id = ?");
        $update->execute([$new_qty, $cart_id]);
    }
    
    echo json_encode(["success" => true]);
} catch(Exception $e) {
    echo json_encode(["error" => $e->getMessage()]);
}
?>
