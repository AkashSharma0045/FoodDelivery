// Sample Data
const restaurants = [
    {
        id: 1,
        name: "Pizza Palace",
        cuisine: "Italian",
        rating: 4.5,
        deliveryTime: "25-30 min",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 2,
        name: "Burger Barn",
        cuisine: "American",
        rating: 4.3,
        deliveryTime: "20-25 min",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 3,
        name: "Sushi",
        cuisine: "Japanese",
        rating: 4.7,
        deliveryTime: "30-35 min",
        image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
];

const foodItems = [
    {
        id: 1,
        name: "Margherita Pizza",
        description: "Classic pizza with tomato sauce and mozzarella",
        price: 800,
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "pizza",
        rating: 4.5
    },
    {
        id: 2,
        name: "Cheeseburger Deluxe",
        description: "Beef patty with cheese, lettuce, and special sauce",
        price: 100,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "burger",
        rating: 4.3
    },
    {
        id: 3,
        name: "Roll",
        description: "Avocado, cucumber, and chiken roll",
        price: 150,
        image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "sushi",
        rating: 4.7
    },
    {
        id: 4,
        name: "Chocolate Lava Cake",
        description: "Warm chocolate cake with molten center",
        price: 300,
        image: "https://images.unsplash.com/photo-1623334044303-241021148842?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "dessert",
        rating: 4.8
    },
    {
        id: 5,
        name: "Mediterranean Salad",
        description: "Fresh vegetables with feta and olives",
        price: 300,
        image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "healthy",
        rating: 4.4
    },
    {
        id: 6,
        name: "Pepperoni Pizza",
        description: "Spicy pepperoni with extra cheese",
        price: 600,
        image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "pizza",
        rating: 4.6
    }
];

// Cart State
let cart = [];
let totalPrice = 0;

// DOM Elements
const restaurantsGrid = document.getElementById('restaurantsGrid');
const foodGrid = document.getElementById('foodGrid');
const cartModal = document.getElementById('cartModal');
const cartItems = document.getElementById('cartItems');
const totalPriceElement = document.querySelector('.total-price');
const cartCount = document.querySelector('.cart-count');
const cartIcon = document.querySelector('.cart-icon');

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    renderRestaurants();
    renderFoodItems();
    setupEventListeners();
});

// Render Functions
function renderRestaurants() {
    restaurantsGrid.innerHTML = restaurants.map(restaurant => `
        <div class="restaurant-card">
            <img src="${restaurant.image}" alt="${restaurant.name}" class="food-image">
            <div class="food-info">
                <h3 class="food-title">${restaurant.name}</h3>
                <p class="food-description">${restaurant.cuisine}</p>
                <div class="rating">
                    <i class="fas fa-star"></i>
                    <span>${restaurant.rating}</span>
                    <span>•</span>
                    <span>${restaurant.deliveryTime}</span>
                </div>
            </div>
        </div>
    `).join('');
}

function renderFoodItems() {
    foodGrid.innerHTML = foodItems.map(item => `
        <div class="food-card" data-id="${item.id}">
            <img src="${item.image}" alt="${item.name}" class="food-image">
            <div class="food-info">
                <h3 class="food-title">${item.name}</h3>
                <p class="food-description">${item.description}</p>
                <div class="rating">
                    <i class="fas fa-star"></i>
                    <span>${item.rating}</span>
                </div>
                <div class="food-price">₹${item.price.toFixed(2)}</div>
                <button class="add-to-cart" onclick="addToCart(${item.id})">
                    <i class="fas fa-plus"></i> Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

function renderCart() {
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        totalPriceElement.textContent = '0.00';
        cartCount.textContent = '0';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>₹${item.price.toFixed(2)}</p>
            </div>
            <div class="cart-item-controls">
                <button onclick="updateQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="updateQuantity(${item.id}, 1)">+</button>
                <button onclick="removeFromCart(${item.id})" style="margin-left: 10px;">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');

    totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalPriceElement.textContent = `₹${totalPrice.toFixed(2)}`;
    cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}

// Cart Functions
function addToCart(itemId) {
    const item = foodItems.find(food => food.id === itemId);
    const existingItem = cart.find(cartItem => cartItem.id === itemId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...item,
            quantity: 1
        });
    }

    renderCart();
    showNotification(`${item.name} added to cart!`);
}

function updateQuantity(itemId, change) {
    const item = cart.find(cartItem => cartItem.id === itemId);
    
    if (item) {
        item.quantity += change;
        
        if (item.quantity <= 0) {
            removeFromCart(itemId);
        } else {
            renderCart();
        }
    }
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    renderCart();
}

// Event Listeners
function setupEventListeners() {
    // Cart toggle
    cartIcon.addEventListener('click', () => {
        cartModal.style.display = 'flex';
    });

    // Close cart
    document.querySelector('.close-cart').addEventListener('click', () => {
        cartModal.style.display = 'none';
    });

    // Close cart when clicking outside
    cartModal.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.style.display = 'none';
        }
    });

    // Search functionality
    document.querySelector('.search-box button').addEventListener('click', () => {
        const searchTerm = document.querySelector('.search-box input').value.toLowerCase();
        if (searchTerm) {
            const filtered = foodItems.filter(item => 
                item.name.toLowerCase().includes(searchTerm) ||
                item.description.toLowerCase().includes(searchTerm)
            );
            renderFilteredFoodItems(filtered);
        }
    });

    // Category filter
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', (e) => {
            const category = e.currentTarget.querySelector('h3').textContent.toLowerCase();
            const filtered = foodItems.filter(item => 
                item.category === category
            );
            renderFilteredFoodItems(filtered);
        });
    });

    // Checkout button
    document.querySelector('.checkout-btn').addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }
        
        alert(`Order placed successfully! Total: ₹${totalPrice.toFixed(2)}`);
        cart = [];
        renderCart();
        cartModal.style.display = 'none';
    });
}

// Helper Functions
function renderFilteredFoodItems(filteredItems) {
    if (filteredItems.length === 0) {
        foodGrid.innerHTML = '<p class="no-items">No items found</p>';
        return;
    }

    foodGrid.innerHTML = filteredItems.map(item => `
        <div class="food-card">
            <img src="${item.image}" alt="${item.name}" class="food-image">
            <div class="food-info">
                <h3 class="food-title">${item.name}</h3>
                <p class="food-description">${item.description}</p>
                <div class="rating">
                    <i class="fas fa-star"></i>
                    <span>${item.rating}</span>
                </div>
                <div class="food-price">₹${item.price.toFixed(2)}</div>
                <button class="add-to-cart" onclick="addToCart(${item.id})">
                    <i class="fas fa-plus"></i> Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 1rem 2rem;
        border-radius: 5px;
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .no-items {
        grid-column: 1 / -1;
        text-align: center;
        padding: 3rem;
        font-size: 1.2rem;
        color: #666;
    }
`;
document.head.appendChild(style);