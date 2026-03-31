<?php
require_once 'config.php';
header('Content-Type: application/json');

try {
    $stmt = $pdo->query("
        SELECT c.id as cart_id, c.quantity, p.id as product_id, p.name, p.price, p.image 
        FROM cart c 
        JOIN products p ON c.product_id = p.id
    ");
    $cart = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    $total = 0;
    foreach($cart as $item) {
        $total += $item['price'] * $item['quantity'];
    }
    
    echo json_encode(["items" => $cart, "total" => $total]);
} catch(Exception $e) {
    echo json_encode(["error" => $e->getMessage()]);
}
?>
