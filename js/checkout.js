// checkout.js
async function loadCheckout() {
    try {
        const res = await fetch('php/get_cart.php');
        const data = await res.json();
        
        const container = document.getElementById('checkout-items');
        if (!container) return; // Not on checkout page

        if (!data.items || data.items.length === 0) {
            container.innerHTML = `
                <div class="text-center py-16 glass-panel">
                    <span class="material-icons text-6xl text-gray-600 mb-4">shopping_cart</span>
                    <h3 class="text-xl text-white font-bold tracking-widest uppercase mb-2">Your cart is empty</h3>
                    <p class="text-gray-400 mb-6">Looks like you haven't added any gear yet.</p>
                    <a href="index.html" class="glow-button px-8 py-3 rounded-full font-bold uppercase tracking-wide inline-block">Return to Shop</a>
                </div>
            `;
            const btn = document.getElementById('pay-btn');
            if(btn) {
                btn.disabled = true;
                btn.classList.add('opacity-50', 'cursor-not-allowed');
            }
            updateSummary(0);
            return;
        }
        
        container.innerHTML = data.items.map(item => `
            <div class="glass-panel p-4 sm:p-6 flex flex-col sm:flex-row items-center gap-6 glow-border bg-black/40">
                <img src="${item.image}" alt="${item.name}" class="w-24 h-28 object-cover rounded-lg shadow-lg border border-gray-800">
                <div class="flex-1 text-center sm:text-left">
                    <h3 class="text-white font-bold text-lg mb-1">${item.name}</h3>
                    <p class="text-[#00f0ff] font-medium text-sm">Rs ${parseFloat(item.price).toFixed(2)}</p>
                </div>
                <div class="flex items-center gap-3 bg-gray-900/50 p-2 rounded-lg border border-gray-800">
                    <button onclick="updateQuantity(${item.cart_id}, 'decrease')" class="w-8 h-8 rounded-md bg-black text-gray-400 hover:text-white hover:bg-gray-800 flex items-center justify-center transition-colors shadow-inner"><span class="material-icons text-sm">remove</span></button>
                    <span class="text-white font-bold w-6 text-center">${item.quantity}</span>
                    <button onclick="updateQuantity(${item.cart_id}, 'increase')" class="w-8 h-8 rounded-md bg-black text-gray-400 hover:text-white hover:bg-gray-800 flex items-center justify-center transition-colors shadow-inner"><span class="material-icons text-sm">add</span></button>
                </div>
                <div class="text-center sm:text-right w-full sm:w-28 mt-4 sm:mt-0">
                    <p class="text-gray-400 text-xs mb-1">Subtotal</p>
                    <p class="text-white font-bold text-lg">Rs ${(item.price * item.quantity).toFixed(2)}</p>
                </div>
            </div>
        `).join('');
        
        updateSummary(data.total);
    } catch(e) {
        console.error("Checkout load error", e);
    }
}

function updateSummary(subtotal) {
    const smSub = document.getElementById('summary-subtotal');
    if (!smSub) return;

    const shipping = subtotal > 0 ? 500 : 0;
    const tax = subtotal * 0.18;
    const total = subtotal + shipping + tax;
    
    smSub.textContent = 'Rs ' + subtotal.toFixed(2);
    document.getElementById('summary-tax').textContent = 'Rs ' + tax.toFixed(2);
    document.getElementById('summary-total').textContent = 'Rs ' + total.toFixed(2);
}

document.addEventListener('DOMContentLoaded', () => {
    loadCheckout();
    
    const payBtn = document.getElementById('pay-btn');
    if (payBtn) {
        payBtn.addEventListener('click', async () => {
            if (payBtn.disabled) return;
            
            const originalText = payBtn.innerHTML;
            payBtn.innerHTML = '<span class="material-icons animate-spin mr-2">refresh</span> Processing...';
            payBtn.disabled = true;
            
            try {
                const res = await fetch('php/checkout.php', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ placeholder_payment_token: 'tok_xxx' })
                });
                const data = await res.json();
                
                if (data.success) {
                    alert(data.message + "\\nTransaction ID: " + data.transaction_id);
                    window.location.href = 'index.html';
                } else {
                    alert("Payment failed: " + data.error);
                    payBtn.innerHTML = originalText;
                    payBtn.disabled = false;
                }
            } catch(e) {
                alert("Error processing payment.");
                payBtn.innerHTML = originalText;
                payBtn.disabled = false;
            }
        });
    }
});
