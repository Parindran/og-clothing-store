<?php
require_once 'config.php';
header('Content-Type: application/json');

$data = json_decode(file_get_contents('php://input'), true);

// Normally process Stripe payment here using $data['payment_method_id'] etc.
// For this mock, we just clear the cart and return a success response.

try {
    // In reality you would check if cart is empty, compute total on the backend, check Stripe API... etc.
    $stmt = $pdo->query("DELETE FROM cart");
    
    echo json_encode([
        "success" => true,
        "message" => "Order placed successfully. Paid via mock Stripe.",
        "transaction_id" => "pi_" . bin2hex(random_bytes(10))
    ]);
} catch(Exception $e) {
    echo json_encode(["error" => $e->getMessage()]);
}
?>
