const menuItems = [
  { id: 1, name: 'Ela Margherita Pizza', description: 'Thin crust, San Marzano tomatoes, fresh mozzarella, basil', price: 12.99, image: 'assets/dish1.jpg' },
  { id: 2, name: 'Seared Salmon Sushi Bowl', description: 'Warm rice, salmon, avocado, cucumber, sesame glaze', price: 14.49, image: 'assets/dish2.jpg' },
  { id: 3, name: 'Garden Veggie Burger', description: 'Chickpea patty, roasted peppers, arugula, garlic aioli', price: 11.75, image: 'assets/dish3.jpg' },
  { id: 4, name: 'Street Chicken Tacos', description: 'Grilled chicken, cilantro, pickled onions, lime crema', price: 10.5, image: 'assets/dish4.jpg' },
  { id: 5, name: 'Classic Caesar Salad', description: 'Crisp romaine, shaved parmesan, house-made croutons', price: 9.25, image: 'assets/dish5.jpg' },
  { id: 6, name: 'Double Chocolate Shake', description: 'Rich chocolate, vanilla ice cream, whipped cream', price: 6.95, image: 'assets/dish6.jpg' },
];

const cart = new Map();
const menuContainer = document.getElementById('menu-items');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');
const checkoutBtn = document.getElementById('checkout-btn');

function formatPrice(value) {
  return `$${value.toFixed(2)}`;
}

function renderMenu() {
  menuContainer.innerHTML = '';

  menuItems.forEach(item => {
    const card = document.createElement('article');
    card.className = 'menu-card';
    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}" />
      <h3>${item.name}</h3>
      <p>${item.description}</p>
      <div class="price">${formatPrice(item.price)}</div>
      <button data-id="${item.id}">Add to cart</button>
    `;

    const button = card.querySelector('button');
    button.addEventListener('click', () => addToCart(item));
    menuContainer.appendChild(card);
  });
}

function renderCart() {
  cartItemsContainer.innerHTML = '';
  let total = 0;
  let count = 0;

  cart.forEach((quantity, id) => {
    const item = menuItems.find(menuItem => menuItem.id === id);
    if (!item) return;

    const itemTotal = item.price * quantity;
    total += itemTotal;
    count += quantity;

    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
    cartItem.innerHTML = `
      <div>
        <strong>${item.name}</strong>
        <span>${quantity} × ${formatPrice(item.price)}</span>
      </div>
      <div class="cart-actions">
        <button data-action="decrease" data-id="${item.id}">-</button>
        <button data-action="increase" data-id="${item.id}">+</button>
      </div>
    `;

    cartItemsContainer.appendChild(cartItem);
  });

  if (count === 0) {
    cartItemsContainer.innerHTML = '<p>Your cart is empty. Add something delicious!</p>';
  }

  cartCount.textContent = count;
  cartTotal.textContent = formatPrice(total);
  checkoutBtn.disabled = count === 0;
}

function addToCart(item) {
  const current = cart.get(item.id) || 0;
  cart.set(item.id, current + 1);
  renderCart();
}

function updateCartItem(id, delta) {
  const current = cart.get(id) || 0;
  const next = current + delta;
  if (next <= 0) {
    cart.delete(id);
  } else {
    cart.set(id, next);
  }
  renderCart();
}

cartItemsContainer.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const action = button.dataset.action;
  const id = Number(button.dataset.id);
  if (action === 'increase') {
    updateCartItem(id, 1);
  } else if (action === 'decrease') {
    updateCartItem(id, -1);
  }
});

checkoutBtn.addEventListener('click', () => {
  if (cart.size === 0) return;
  alert('Thanks for your order! Ela is delivering your meal now.');
  cart.clear();
  renderCart();
});

renderMenu();
renderCart();
