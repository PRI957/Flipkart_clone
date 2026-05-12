/* =============================================
   FLIPMART CLONE - cart.js
   Cart page logic: render, qty, total, order
   ============================================= */

// ---- STATE ----
let cart = [];       // loaded from localStorage
const PLATFORM_FEE = 3;

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
  loadCartFromStorage();
  loadDarkMode();
  renderCart();
});

// ========== STORAGE ==========

/** Load cart from localStorage */
const loadCartFromStorage = () => {
  const saved = localStorage.getItem('flipmart_cart');
  cart = saved ? JSON.parse(saved) : [];
};

/** Save cart to localStorage */
const saveCart = () => {
  localStorage.setItem('flipmart_cart', JSON.stringify(cart));
};

// ========== RENDER CART ==========

/** Render the full cart UI */
const renderCart = () => {
  const emptyCart = document.getElementById('emptyCart');
  const cartContent = document.getElementById('cartContent');
  const cartItemsList = document.getElementById('cartItemsList');

  if (cart.length === 0) {
    emptyCart.style.display = 'block';
    cartContent.style.display = 'none';
    return;
  }

  emptyCart.style.display = 'none';
  cartContent.style.display = 'flex';

  // Update item count label
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById('cartItemCount').textContent = `${totalItems} Item${totalItems > 1 ? 's' : ''} in Cart`;

  // Render each item using map()
  cartItemsList.innerHTML = cart.map(item => `
    <div class="cart-item" id="cart-item-${item.id}">
      <img class="cart-item-img" src="${item.img}" alt="${item.title}"
        onerror="this.src='https://via.placeholder.com/90x90?text=No+Image'"/>

      <div class="cart-item-details">
        <div class="cart-item-brand">${item.brand}</div>
        <div class="cart-item-title">${item.title}</div>

        <div class="cart-item-price">
          <span class="price-current">₹${(item.price * item.qty).toLocaleString()}</span>
          <span class="price-original">₹${(item.originalPrice * item.qty).toLocaleString()}</span>
          <span class="price-discount">${item.discount}% off</span>
        </div>

        <!-- QUANTITY CONTROLS -->
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)" ${item.qty <= 1 ? 'disabled' : ''}>−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)" ${item.qty >= 10 ? 'disabled' : ''}>+</button>
        </div>

        <button class="remove-btn" onclick="removeItem(${item.id})">
          <i class="fa fa-trash"></i> Remove
        </button>
      </div>
    </div>
  `).join('');

  updatePriceSummary();
};

// ========== QUANTITY CHANGE ==========

/**
 * Change item quantity in cart
 * @param {number} id - product id
 * @param {number} delta - +1 or -1
 */
const changeQty = (id, delta) => {
  const item = cart.find(i => i.id === id);
  if (!item) return;

  item.qty += delta;

  // Remove item if qty drops to 0
  if (item.qty <= 0) {
    removeItem(id);
    return;
  }

  saveCart();
  renderCart();
  showToast(delta > 0 ? '✅ Quantity increased' : '✅ Quantity decreased');
};

// ========== REMOVE ITEM ==========

/**
 * Remove a specific item from cart
 * @param {number} id - product id to remove
 */
const removeItem = (id) => {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  renderCart();
  showToast('🗑️ Item removed from cart');
};

// ========== CLEAR CART ==========

/** Remove all items from cart */
const clearCart = () => {
  if (cart.length === 0) return;
  if (!confirm('Are you sure you want to clear the cart?')) return;
  cart = [];
  saveCart();
  renderCart();
  showToast('🗑️ Cart cleared');
};

// ========== PRICE SUMMARY ==========

/** Calculate and update price details panel using reduce() */
const updatePriceSummary = () => {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  // Total MRP = sum of (originalPrice * qty) for all items
  const totalMRP = cart.reduce((sum, item) => sum + item.originalPrice * item.qty, 0);

  // Total discount = sum of (discount amount * qty) for all items
  const totalDiscount = cart.reduce((sum, item) => {
    const discountAmt = item.originalPrice - item.price;
    return sum + discountAmt * item.qty;
  }, 0);

  // Net total = MRP - discount
  const netTotal = totalMRP - totalDiscount;

  // Delivery is FREE if total > 500
  const delivery = netTotal > 500 ? 0 : 40;
  const grandTotal = netTotal + delivery + PLATFORM_FEE;
  const savings = totalDiscount - PLATFORM_FEE + (delivery === 0 ? 0 : -delivery);

  // Update DOM
  document.getElementById('priceLabel').textContent = `Price (${totalItems} item${totalItems > 1 ? 's' : ''})`;
  document.getElementById('totalMRP').textContent = `₹${totalMRP.toLocaleString()}`;
  document.getElementById('totalDiscount').textContent = `-₹${totalDiscount.toLocaleString()}`;
  document.getElementById('deliveryCharge').textContent = delivery === 0 ? 'FREE' : `₹${delivery}`;
  document.getElementById('grandTotal').textContent = `₹${grandTotal.toLocaleString()}`;

  if (savings > 0) {
    document.getElementById('savingsText').textContent =
      `🎉 You will save ₹${savings.toLocaleString()} on this order`;
  }
};

// ========== PLACE ORDER ==========

/** Simulate placing an order */
const placeOrder = () => {
  if (cart.length === 0) return;
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0) + PLATFORM_FEE;
  showToast(`🎉 Order placed! ₹${total.toLocaleString()} will be charged.`);
  setTimeout(() => {
    alert(`✅ Order Placed Successfully!\n\nTotal: ₹${total.toLocaleString()}\nExpected delivery: 2-5 business days\n\nThank you for shopping with FlipMart!`);
    cart = [];
    saveCart();
    renderCart();
  }, 500);
};

// ========== DARK MODE ==========

const toggleDark = () => {
  document.body.classList.toggle('dark-mode');
  document.body.classList.toggle('light-mode');
  const isDark = document.body.classList.contains('dark-mode');
  localStorage.setItem('flipmart_dark', isDark);
};

const loadDarkMode = () => {
  const isDark = localStorage.getItem('flipmart_dark') === 'true';
  if (isDark) {
    document.body.classList.add('dark-mode');
    document.body.classList.remove('light-mode');
  }
};

// ========== TOAST ==========

let toastTimer;
/**
 * Show toast notification
 * @param {string} msg
 */
const showToast = (msg) => {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
};
