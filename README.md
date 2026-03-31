# OG Clothing E-commerce Store

A premium ecommerce apparel website featuring a dark neon theme, glassmorphism UI, a custom vanilla PHP backend, and a MySQL database integration.

## Tech Stack
- **Frontend:** HTML5, CSS3, Vanilla JS, Tailwind CSS (via CDN), custom CSS.
- **Backend:** Vanilla PHP, MySQL (PDO).
- **Design:** Dark Gradient Neon Theme with Glassmorphism effects.

## Project Structure
```text
/og-clothing-store
├── index.html            # Main Landing Page / Catalog
├── checkout.html         # Secure Checkout Flow
├── css/
│   └── style.css         # Global Styles & Glass UI
├── js/
│   ├── app.js            # Frontend Interactions (Search, Grid)
│   ├── cart.js           # Cart State & API calls
│   └── checkout.js       # Checkout display logic
├── php/
│   ├── config.php            # MySQL DB credentials & DB Creation
│   ├── schema.sql            # Table definitions & Dummy Seed Data
│   ├── get_products.php      # Products API
│   ├── get_cart.php          # Retrieve Cart API
│   ├── add_to_cart.php       # Add to Cart API
│   ├── update_cart.php       # Update Quantity API
│   ├── remove_from_cart.php  # Remove from Cart API
│   ├── checkout.php          # Mock Stripe Payment API
│   └── init.php              # Helper to run schema.sql
└── README.md
```

## How to Run Locally

1. **Prerequisites**
   - Install XAMPP, WAMP, or any local server running PHP and MySQL.
   - Ensure the MySQL component is running (default port 3306).

2. **Setup the Project**
   - Ensure this `og-clothing-store` folder is within your server's public directory (e.g., `C:/xampp/htdocs/og-clothing-store` or `/var/www/html/og-clothing-store`).
   
3. **Initialize the Database**
   - Open your browser and navigate to:
     `http://localhost/og-clothing-store/php/init.php`
   - This will automatically connect to MySQL as `root` (empty password by default), create the `og_clothing` database, create the `products` and `cart` tables, and insert high-quality dummy product data.

4. **View the Website**
   - Navigate to `http://localhost/og-clothing-store/index.html`
   - You can browse products, add items to the cart via AJAX, manage the slide-in cart drawer, and simulate a Stripe-ready checkout session.

## Features
- **Responsive mobile design**: Looks phenomenal on desktop and scales flawlessly.
- **Premium Aesthetics**: Glowing Neon UI components combined with `<div class="glass-panel">` backdrops powered by `backdrop-filter`.
- **Vanilla JS Engine**: Seamless state updates, quantity modifications, slide-in toggles, and instant search filter.
- **RESTful PHP Backbone**: Smooth syncing and JSON responses matching real-world modern ecommerce setups.
