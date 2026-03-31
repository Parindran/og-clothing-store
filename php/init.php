<?php
// init.php
require_once 'config.php';
$schema = file_get_contents('schema.sql');
try {
    $pdo->exec($schema);
    echo "<h1>Database Setup Complete</h1>";
    echo "<p>Connected to <b>og_clothing</b>. Schema and dummy products imported successfully.</p>";
    echo "<a href='../index.html'>Go to Homepage</a>";
} catch(Exception $e) {
    echo "<h1>Error</h1>";
    echo "<p>Could not initialize schema: " . $e->getMessage() . "</p>";
}
?>
