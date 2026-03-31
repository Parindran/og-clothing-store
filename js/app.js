// app.js
let productsData = [];

async function fetchProducts() {
    try {
        const res = await fetch('php/get_products.php');
        productsData = await res.json();
        renderProducts(productsData);
    } catch(e) {
        console.error("Error fetching products:", e);
        document.getElementById('product-grid').innerHTML = '<p class="text-red-500 text-center col-span-full">Failed to load products.</p>';
    }
}

function renderProducts(products) {
    const grid = document.getElementById('product-grid');
    if (!grid) return;
    
    if (products.length === 0) {
        grid.innerHTML = '<p class="text-gray-500 text-center col-span-full py-10">No products found for this search.</p>';
        return;
    }
    
    grid.innerHTML = products.map(product => `
        <div class="glass-panel p-4 flex flex-col h-full glow-border group relative overflow-hidden bg-black/40">
            <div class="bg-gradient-to-br from-gray-900 to-[#111] rounded-lg mb-4 h-[300px] overflow-hidden relative border border-gray-800">
                <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500">
                <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                    <button onclick="addToCart(${product.id})" class="glow-button px-6 py-3 rounded-full font-bold uppercase text-xs tracking-wider translate-y-4 group-hover:translate-y-0 transition-all flex items-center">
                        <span class="material-icons text-sm mr-1">add_shopping_cart</span> Quick Add
                    </button>
                </div>
            </div>
            <div class="flex-1 flex flex-col px-2 pb-2">
                <h3 class="text-white font-bold text-lg mb-1 leading-tight line-clamp-2">${product.name}</h3>
                <p class="text-gray-400 text-sm mb-4 line-clamp-2 leading-relaxed">${product.description}</p>
                <div class="mt-auto flex justify-between items-end">
                    <span class="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Rs ${parseFloat(product.price).toFixed(2)}</span>
                </div>
            </div>
        </div>
    `).join('');
}

document.addEventListener('DOMContentLoaded', () => {
    fetchProducts();
    
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const filtered = productsData.filter(p => 
                p.name.toLowerCase().includes(query) || 
                p.description.toLowerCase().includes(query)
            );
            renderProducts(filtered);
        });
    }
});
