// cart.js
let cartData = { items: [], total: 0 };

async function fetchCart() {
    try {
        const res = await fetch('php/get_cart.php');
        const data = await res.json();
        if (data.items) {
            cartData = data;
            updateCartUI();
        }
    } catch(e) {
        console.error("Cart fetch error", e);
    }
}

async function addToCart(productId) {
    try {
        const res = await fetch('php/add_to_cart.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ product_id: productId })
        });
        const data = await res.json();
        if (data.success) {
            openCart();
            fetchCart();
        }
    } catch(e) {
        console.error("Add to cart error", e);
    }
}

async function updateQuantity(cartId, action) {
    try {
        const res = await fetch('php/update_cart.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ cart_id: cartId, action: action })
        });
        const data = await res.json();
        if (data.success) {
            fetchCart();
            if (typeof loadCheckout === 'function') {
                loadCheckout();
            }
        }
    } catch(e) {
        console.error("Update qty error", e);
    }
}

function updateCartUI() {
    // Update badge count
    const countEl = document.getElementById('cart-count');
    if (countEl) {
        let count = 0;
        cartData.items.forEach(item => count += item.quantity);
        countEl.textContent = count;
    }

    // Update cart drawer items
    const itemsContainer = document.getElementById('cart-items');
    if (itemsContainer) {
        if (cartData.items.length === 0) {
            itemsContainer.innerHTML = '<p class="text-gray-500 text-center py-10">Your cart is empty.</p>';
        } else {
            itemsContainer.innerHTML = cartData.items.map(item => `
                <div class="flex items-center gap-4 bg-gray-900/50 p-3 rounded-xl border border-gray-800">
                    <img src="${item.image}" alt="${item.name}" class="w-16 h-20 object-cover rounded-lg shadow-md">
                    <div class="flex-1">
                        <h4 class="text-sm font-bold text-white mb-1 line-clamp-1">${item.name}</h4>
                        <p class="text-xs text-[#00f0ff] mb-2 font-bold">Rs ${parseFloat(item.price).toFixed(2)}</p>
                        <div class="flex items-center gap-3">
                            <button onclick="updateQuantity(${item.cart_id}, 'decrease')" class="text-gray-400 hover:text-white w-6 h-6 flex items-center justify-center bg-black rounded-md transition-colors"><span class="material-icons text-sm">remove</span></button>
                            <span class="text-white text-xs font-bold w-4 text-center">${item.quantity}</span>
                            <button onclick="updateQuantity(${item.cart_id}, 'increase')" class="text-gray-400 hover:text-white w-6 h-6 flex items-center justify-center bg-black rounded-md transition-colors"><span class="material-icons text-sm">add</span></button>
                        </div>
                    </div>
                </div>
            `).join('');
        }
    }

    // Update cart subtotal
    const subtotalEl = document.getElementById('cart-subtotal');
    if (subtotalEl) {
        subtotalEl.textContent = 'Rs ' + parseFloat(cartData.total).toFixed(2);
    }
}

// Global cart toggle functions
function openCart() {
    document.getElementById('cart-drawer')?.classList.add('open');
    document.getElementById('cart-overlay')?.classList.add('open');
}

function closeCart() {
    document.getElementById('cart-drawer')?.classList.remove('open');
    document.getElementById('cart-overlay')?.classList.remove('open');
}

// Initial fetch
document.addEventListener('DOMContentLoaded', () => {
    fetchCart();
    
    // Attach toggle events
    document.getElementById('cart-btn')?.addEventListener('click', openCart);
    document.getElementById('close-cart')?.addEventListener('click', closeCart);
    document.getElementById('cart-overlay')?.addEventListener('click', closeCart);
});
