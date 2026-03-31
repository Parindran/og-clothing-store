CREATE DATABASE IF NOT EXISTS `og_clothing`;
USE `og_clothing`;

CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    image VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS cart (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Insert dummy data if table is empty
INSERT INTO products (name, description, price, image) 
SELECT * FROM (
    SELECT 'Lamelo Ball Charlotte Jersey', 'Premium edition Charlotte Hornets jersey. Engineered precision meets streetwear aesthetics.', 4499.00, 'https://images.unsplash.com/photo-1518063319789-7217e6706b04?auto=format&fit=crop&q=80&w=400&h=500' UNION ALL
    SELECT 'Kyrie Irving Celtics Jersey', 'Premium edition Boston Celtics jersey.', 3000.00, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=400&h=500' UNION ALL
    SELECT 'Lebron James Lakers Jersey', 'Premium edition Lakers home jersey. 2026 elite series.', 8000.00, 'https://images.unsplash.com/photo-1574626003180-87be3de7a5f3?auto=format&fit=crop&q=80&w=400&h=500' UNION ALL
    SELECT 'Luka Doncic Mavericks Jersey', 'Premium edition Mavericks away jersey.', 5000.00, 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=400&h=500' UNION ALL
    SELECT 'Man City Away Kit', 'Official 2026 elite series away kit.', 4499.00, 'https://images.unsplash.com/photo-1530884698386-d42ad3199b1f?auto=format&fit=crop&q=80&w=400&h=500'
) as tmp
WHERE NOT EXISTS (
    SELECT name FROM products WHERE name = 'Lamelo Ball Charlotte Jersey'
);
