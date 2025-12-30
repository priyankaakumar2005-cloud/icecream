// Products data
const products = [
    {
        id: 1,
        title: "Classic Vanilla",
        flavor: "Madagascar Vanilla Bean",
        price: 4.99,
        rating: 4.5,
        emoji: "🍦"
    },
    {
        id: 2,
        title: "Chocolate Dream",
        flavor: "Rich Belgian Chocolate",
        price: 5.49,
        rating: 5,
        emoji: "🍫"
    },
    {
        id: 3,
        title: "Strawberry Bliss",
        flavor: "Fresh Strawberry",
        price: 4.99,
        rating: 4.8,
        emoji: "🍓"
    },
    {
        id: 4,
        title: "Mint Chocolate Chip",
        flavor: "Cool Mint with Chocolate",
        price: 5.29,
        rating: 4.7,
        emoji: "🍃"
    },
    {
        id: 5,
        title: "Caramel Swirl",
        flavor: "Salted Caramel",
        price: 5.99,
        rating: 4.9,
        emoji: "🍮"
    },
    {
        id: 6,
        title: "Cookie Dough",
        flavor: "Chocolate Chip Cookie Dough",
        price: 6.49,
        rating: 5,
        emoji: "🍪"
    },
    {
        id: 7,
        title: "Mango Tango",
        flavor: "Tropical Mango",
        price: 5.29,
        rating: 4.6,
        emoji: "🥭"
    },
    {
        id: 8,
        title: "Pistachio Paradise",
        flavor: "Roasted Pistachio",
        price: 6.99,
        rating: 4.4,
        emoji: "🌰"
    }
];

// Cart array
let cart = [];

// Render products on page load
function renderProducts() {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-image">${product.emoji}</div>
            <h3 class="product-title">${product.title}</h3>
            <p class="product-flavor">${product.flavor}</p>
            <div class="product-rating">${'⭐'.repeat(Math.floor(product.rating))} ${product.rating}</div>
            <div class="product-price">$${product.price.toFixed(2)}</div>
            <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        </div>
    `).join('');
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartCount();
    showNotification('Added to cart! 🎉');
}

// Update cart count
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
}

// Toggle between products page and cart page
function toggleCart() {
    const productsPage = document.getElementById('productsPage');
    const cartPage = document.getElementById('cartPage');
    
    if (cartPage.classList.contains('active')) {
        cartPage.classList.remove('active');
        productsPage.style.display = 'block';
    } else {
        cartPage.classList.add('active');
        productsPage.style.display = 'none';
        renderCart();
    }
}

// Render cart items
function renderCart() {
    const cartItems = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <h3>Your cart is empty</h3>
                <p>Add some delicious ice cream!</p>
            </div>
        `;
        return;
    }

    const itemsHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.emoji} ${item.title}</div>
                <div class="cart-item-flavor">${item.flavor}</div>
            </div>
            <div class="cart-item-controls">
                <button class="quantity-btn" onclick="decreaseQuantity(${item.id})">-</button>
                <span class="quantity">${item.quantity}</span>
                <button class="quantity-btn" onclick="increaseQuantity(${item.id})">+</button>
                <div class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    cartItems.innerHTML = itemsHTML + `
        <div class="cart-total">
            <strong>Total: $${total.toFixed(2)}</strong>
        </div>
    `;
}

// Increase quantity
function increaseQuantity(productId) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity++;
        updateCartCount();
        renderCart();
    }
}

// Decrease quantity
function decreaseQuantity(productId) {
    const item = cart.find(item => item.id === productId);
    if (item && item.quantity > 1) {
        item.quantity--;
        updateCartCount();
        renderCart();
    }
}

// Remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    renderCart();
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        left: 50%;
        transform: translateX(-50%);
        background: #4caf50;
        color: white;
        padding: 15px 30px;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.3);
        z-index: 2000;
        animation: slideDown 0.3s ease;
    `;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 2000);
}

// Initialize the app
renderProducts();