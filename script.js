const filterButtons = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.menu-card');
const addButtons = document.querySelectorAll('.add-button');
const cartPanel = document.getElementById('cartPanel');
const overlay = document.getElementById('overlay');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');

const cart = [];

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');

    cards.forEach((card) => {
      const matches = button.dataset.filter === 'all' || card.dataset.category === button.dataset.filter;
      card.classList.toggle('hidden', !matches);
    });
  });
});

function updateCart() {
  cartCount.textContent = cart.length;
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  cartTotal.textContent = `$${total}`;

  if (!cart.length) {
    cartItems.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
    return;
  }

  cartItems.innerHTML = cart.map((item) => `
    <div class="cart-row">
      <span>${item.name}</span>
      <strong>$${item.price}</strong>
    </div>
  `).join('');
}

addButtons.forEach((button) => {
  button.addEventListener('click', () => {
    cart.push({ name: button.dataset.name, price: Number(button.dataset.price) });
    updateCart();

    const original = button.innerHTML;
    button.classList.add('added');
    button.innerHTML = '<span>✓</span> Added';
    setTimeout(() => {
      button.classList.remove('added');
      button.innerHTML = original;
    }, 900);
  });
});

function openCart() {
  cartPanel.classList.add('open');
  overlay.classList.add('open');
  cartPanel.setAttribute('aria-hidden', 'false');
}

function closeCart() {
  cartPanel.classList.remove('open');
  overlay.classList.remove('open');
  cartPanel.setAttribute('aria-hidden', 'true');
}

document.getElementById('cartButton').addEventListener('click', openCart);
document.getElementById('closeCart').addEventListener('click', closeCart);
overlay.addEventListener('click', closeCart);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeCart();
});
