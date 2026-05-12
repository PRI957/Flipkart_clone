/* =============================================
   FLIPMART CLONE - script.js
   Main page logic: products, cart, search, slider
   ============================================= */

// ---- PRODUCT DATA (JSON Array) ----
const products = [
  // MOBILES
  { id: 1, brand: "Samsung", title: "Samsung Galaxy S24 Ultra 5G (Titanium Black, 12GB RAM, 256GB)", category: "Mobiles", price: 109999, originalPrice: 134999, discount: 19, rating: 4.5, reviews: 12430, img: "https://m.media-amazon.com/images/I/71Sa3dqTqzL._AC_UF1000,1000_QL80_.jpg" },
  { id: 2, brand: "Apple", title: "Apple iPhone 15 Pro (Black Titanium, 128GB)", category: "Mobiles", price: 119900, originalPrice: 134900, discount: 11, rating: 4.7, reviews: 8720, img: "https://m.media-amazon.com/images/I/61bK6PMOC3L._AC_UF1000,1000_QL80_.jpg" },
  { id: 3, brand: "OnePlus", title: "OnePlus 12 5G (Flowy Emerald, 12GB RAM, 256GB)", category: "Mobiles", price: 64999, originalPrice: 69999, discount: 7, rating: 4.4, reviews: 5690, img: "https://m.media-amazon.com/images/I/61a2y1FBKBL._AC_UF1000,1000_QL80_.jpg" },
  { id: 4, brand: "Redmi", title: "Redmi Note 13 Pro+ 5G (Midnight Black, 12GB RAM)", category: "Mobiles", price: 31999, originalPrice: 38999, discount: 18, rating: 4.3, reviews: 9810, img: "https://m.media-amazon.com/images/I/71oVMjWtQJL._AC_UF1000,1000_QL80_.jpg" },

  // ELECTRONICS
  { id: 5, brand: "Sony", title: "Sony Bravia 55 inch 4K Ultra HD Smart LED TV", category: "Electronics", price: 74990, originalPrice: 120000, discount: 38, rating: 4.5, reviews: 3450, img: "https://m.media-amazon.com/images/I/81T5ueHWAFL._AC_UF1000,1000_QL80_.jpg" },
  { id: 6, brand: "Dell", title: "Dell Inspiron 15 Laptop Intel Core i5, 16GB RAM, 512GB SSD", category: "Electronics", price: 62990, originalPrice: 80000, discount: 21, rating: 4.3, reviews: 6230, img: "https://m.media-amazon.com/images/I/61o4yLf6CQL._AC_UF1000,1000_QL80_.jpg" },
  { id: 7, brand: "boAt", title: "boAt Airdopes 141 True Wireless Earbuds with 42H Playback", category: "Electronics", price: 1299, originalPrice: 4490, discount: 71, rating: 4.1, reviews: 45670, img: "https://m.media-amazon.com/images/I/51IFEOmSIlL._AC_UF1000,1000_QL80_.jpg" },
  { id: 8, brand: "Canon", title: "Canon EOS R50 Mirrorless Camera (White) with 18-45mm Lens", category: "Electronics", price: 74995, originalPrice: 95000, discount: 21, rating: 4.6, reviews: 1230, img: "https://m.media-amazon.com/images/I/81hLnkKDKCL._AC_UF1000,1000_QL80_.jpg" },

  // FASHION
  { id: 9, brand: "Levi's", title: "Levi's Men's 511 Slim Fit Jeans - Dark Blue", category: "Fashion", price: 2099, originalPrice: 3999, discount: 48, rating: 4.3, reviews: 18900, img: "https://m.media-amazon.com/images/I/81cPaRj9FXL._UX466_.jpg" },
  { id: 10, brand: "Nike", title: "Nike Air Max 270 Men's Running Shoes - Black/White", category: "Fashion", price: 9995, originalPrice: 12995, discount: 23, rating: 4.5, reviews: 7650, img: "https://m.media-amazon.com/images/I/61L6v9qGpQL._UX575_.jpg" },
  { id: 11, brand: "Zara", title: "Zara Women's Floral Print Maxi Dress - Multi Color", category: "Fashion", price: 3490, originalPrice: 5990, discount: 42, rating: 4.2, reviews: 3240, img: "https://static.zara.net/assets/public/d09e/d29b/ac5a45c59abc/e68f1d33eddf/08489083250-e1/08489083250-e1.jpg?ts=1725896578888&w=563" },
  { id: 12, brand: "Wildcraft", title: "Wildcraft Men's Trekker Backpack 48L - Olive Green", category: "Fashion", price: 2499, originalPrice: 4999, discount: 50, rating: 4.4, reviews: 5670, img: "https://m.media-amazon.com/images/I/71j4s3Ld6fL._AC_UL1500_.jpg" },

  // APPLIANCES
  { id: 13, brand: "LG", title: "LG 6.5 Kg 5 Star Inverter Fully-Automatic Washing Machine", category: "Appliances", price: 29990, originalPrice: 45000, discount: 33, rating: 4.5, reviews: 4320, img: "https://m.media-amazon.com/images/I/71DUjJGNWzL._AC_UF1000,1000_QL80_.jpg" },
  { id: 14, brand: "Whirlpool", title: "Whirlpool 265 L 3 Star Frost Free Double Door Refrigerator", category: "Appliances", price: 28490, originalPrice: 42000, discount: 32, rating: 4.3, reviews: 2890, img: "https://m.media-amazon.com/images/I/61fv0TZ49XL._AC_UF1000,1000_QL80_.jpg" },
  { id: 15, brand: "Philips", title: "Philips HD9252/90 Air Fryer Rapid Air Technology, 1400W, 4.1L", category: "Appliances", price: 8495, originalPrice: 13995, discount: 39, rating: 4.4, reviews: 22400, img: "https://m.media-amazon.com/images/I/71bfyOXIZFL._AC_UF1000,1000_QL80_.jpg" },
  { id: 16, brand: "Dyson", title: "Dyson V15 Detect Absolute Cordless Vacuum Cleaner", category: "Appliances", price: 64900, originalPrice: 72900, discount: 11, rating: 4.6, reviews: 1560, img: "https://m.media-amazon.com/images/I/71VwzxQoFHL._AC_UF1000,1000_QL80_.jpg" },

  // SPORTS
  { id: 17, brand: "Nivia", title: "Nivia Pro Cricket Kit for Adults - Full Set with Bag", category: "Sports", price: 4299, originalPrice: 7499, discount: 43, rating: 4.2, reviews: 3450, img: "https://m.media-amazon.com/images/I/71JJcb7xJML._AC_UF1000,1000_QL80_.jpg" },
  { id: 18, brand: "Cosco", title: "Cosco Heavy Duty Yoga Mat with Carry Bag - 8mm Thick", category: "Sports", price: 999, originalPrice: 1999, discount: 50, rating: 4.3, reviews: 12300, img: "https://m.media-amazon.com/images/I/71i4CfBHn3L._AC_UF1000,1000_QL80_.jpg" },

  // BOOKS
  { id: 19, brand: "Penguin", title: "Atomic Habits by James Clear – Paperback", category: "Books", price: 399, originalPrice: 799, discount: 50, rating: 4.7, reviews: 56700, img: "https://m.media-amazon.com/images/I/513Y5o-DYtL._AC_UY436_FMwebp_QL65_.jpg" },
  { id: 20, brand: "Harper Collins", title: "The Alchemist by Paulo Coelho – English Paperback", category: "Books", price: 249, originalPrice: 499, discount: 50, rating: 4.6, reviews: 89000, img: "https://m.media-amazon.com/images/I/51Z0nLAfLmL.jpg" },

  // FURNITURE
  { id: 21, brand: "IKEA", title: "IKEA KALLAX Shelf Unit 4 Compartments – White", category: "Furniture", price: 8999, originalPrice: 14999, discount: 40, rating: 4.4, reviews: 2310, img: "https://m.media-amazon.com/images/I/71rNiZdTMXL._AC_UF1000,1000_QL80_.jpg" },
  { id: 22, brand: "Nilkamal", title: "Nilkamal Greko High Back Mesh Office Chair with Lumbar Support", category: "Furniture", price: 12499, originalPrice: 21000, discount: 40, rating: 4.3, reviews: 5600, img: "https://m.media-amazon.com/images/I/71oHGERmPkL._AC_UF1000,1000_QL80_.jpg" },

  // TOYS
  { id: 23, brand: "LEGO", title: "LEGO City Police Station Building Kit – 668 Pieces", category: "Toys", price: 6999, originalPrice: 9999, discount: 30, rating: 4.8, reviews: 8900, img: "https://m.media-amazon.com/images/I/81Rr9QDJXaL._AC_UF1000,1000_QL80_.jpg" },
  { id: 24, brand: "Funskool", title: "Funskool Pictionary Game – Fun Family Board Game", category: "Toys", price: 799, originalPrice: 1299, discount: 38, rating: 4.4, reviews: 6780, img: "https://m.media-amazon.com/images/I/91JmB1YGLLL._AC_UF1000,1000_QL80_.jpg" },

  // GROCERY
  { id: 25, brand: "Tata", title: "Tata Tea Gold 500g Premium Assam Tea Leaves", category: "Grocery", price: 245, originalPrice: 310, discount: 21, rating: 4.5, reviews: 34200, img: "https://m.media-amazon.com/images/I/71GS7PyWWQL._SX522_.jpg" },
  { id: 26, brand: "Amul", title: "Amul Ghee Pure Cow Ghee Jar - 1 Litre", category: "Grocery", price: 599, originalPrice: 680, discount: 12, rating: 4.6, reviews: 21000, img: "https://m.media-amazon.com/images/I/71i2SQNB-OL._SX522_.jpg" },
];

// ---- STATE ----
let cart = [];               // cart array
let currentCategory = 'All'; // current filter
let currentSearch = '';      // current search query
let currentSort = 'default'; // sort mode
let currentSlide = 0;        // hero slider index
let sliderInterval;          // auto-slide timer
let wishlist = new Set();    // wishlist set

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
  loadCartFromStorage();
  loadDarkMode();
  renderProducts(products);
  initSlider();
  updateCartCount();

  // Hide loader after 1 second
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hidden');
  }, 900);
});

// ========== CART STORAGE ==========

/** Load cart from localStorage */
const loadCartFromStorage = () => {
  const saved = localStorage.getItem('flipmart_cart');
  cart = saved ? JSON.parse(saved) : [];
};

/** Save cart to localStorage */
const saveCart = () => {
  localStorage.setItem('flipmart_cart', JSON.stringify(cart));
};

// ========== PRODUCT RENDERING ==========

/**
 * Render products to DOM
 * @param {Array} list - products array to render
 */
const renderProducts = (list) => {
  const grid = document.getElementById('productsGrid');
  const noResults = document.getElementById('noResults');

  if (list.length === 0) {
    grid.innerHTML = '';
    noResults.style.display = 'block';
    return;
  }

  noResults.style.display = 'none';

  // Use map() to create card HTML for each product
  grid.innerHTML = list.map(p => {
    const inCart = cart.some(item => item.id === p.id);
    const inWish = wishlist.has(p.id);
    return `
      <div class="product-card" id="card-${p.id}">
        <span class="product-badge">${p.discount}% OFF</span>
        <button class="wishlist-btn ${inWish ? 'active' : ''}" onclick="toggleWishlist(${p.id}, event)" title="Wishlist">
          <i class="${inWish ? 'fas' : 'far'} fa-heart"></i>
        </button>

        <div class="product-img-wrapper" onclick="quickView(${p.id})">
          <img src="${p.img}" alt="${p.title}" loading="lazy"
            onerror="this.src='https://via.placeholder.com/200x150?text=No+Image'"/>
        </div>

        <div class="product-info">
          <div class="product-brand">${p.brand}</div>
          <div class="product-title">${p.title}</div>

          <div class="product-rating">
            <span class="rating-badge"><i class="fa fa-star"></i> ${p.rating}</span>
            <span class="rating-count">(${p.reviews.toLocaleString()})</span>
          </div>

          <div class="product-price">
            <span class="price-current">₹${p.price.toLocaleString()}</span>
            <span class="price-original">₹${p.originalPrice.toLocaleString()}</span>
            <span class="price-discount">${p.discount}% off</span>
          </div>

          <button class="add-cart-btn ${inCart ? 'added' : ''}"
            id="btn-${p.id}" onclick="addToCart(${p.id})">
            <i class="fa ${inCart ? 'fa-check' : 'fa-shopping-cart'}"></i>
            ${inCart ? 'Added to Cart' : 'Add to Cart'}
          </button>
        </div>
      </div>
    `;
  }).join('');
};

// ========== CART FUNCTIONS ==========

/**
 * Add product to cart (or increase qty if exists)
 * @param {number} id - product id
 */
const addToCart = (id) => {
  const product = products.find(p => p.id === id);
  if (!product) return;

  const existing = cart.find(item => item.id === id);

  if (existing) {
    // Item already in cart — increase quantity
    existing.qty += 1;
    showToast(`✅ Quantity updated (${existing.qty})`);
  } else {
    // Push new item to cart array
    cart.push({ ...product, qty: 1 });
    showToast(`🛒 "${product.brand}" added to cart!`);

    // Update button UI
    const btn = document.getElementById(`btn-${id}`);
    if (btn) {
      btn.classList.add('added');
      btn.innerHTML = `<i class="fa fa-check"></i> Added to Cart`;
    }
  }

  saveCart();
  updateCartCount();
};

/** Update cart count badge in navbar */
const updateCartCount = () => {
  const total = cart.reduce((sum, item) => sum + item.qty, 0);
  const badge = document.getElementById('cartCount');
  if (badge) badge.textContent = total;
};

// ========== WISHLIST ==========
const toggleWishlist = (id, e) => {
  e.stopPropagation();
  const btn = e.currentTarget;
  if (wishlist.has(id)) {
    wishlist.delete(id);
    btn.classList.remove('active');
    btn.innerHTML = '<i class="far fa-heart"></i>';
    showToast('💔 Removed from wishlist');
  } else {
    wishlist.add(id);
    btn.classList.add('active');
    btn.innerHTML = '<i class="fas fa-heart"></i>';
    showToast('❤️ Added to wishlist!');
  }
};

// ========== SEARCH ==========

/** Handle search from desktop search bar */
const handleSearch = () => {
  const input = document.getElementById('searchInput');
  currentSearch = input.value.trim().toLowerCase();
  currentCategory = 'All';
  updateCategoryUI('All');
  applyFilters();
  updateSectionTitle();
};

/** Handle search from mobile search bar */
const handleMobileSearch = () => {
  const input = document.getElementById('mobileSearchInput');
  currentSearch = input.value.trim().toLowerCase();
  document.getElementById('searchInput').value = input.value;
  currentCategory = 'All';
  updateCategoryUI('All');
  applyFilters();
  updateSectionTitle();
  toggleMobileSearch();
};

// Trigger search on Enter key
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('searchInput')?.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') handleSearch();
    if (e.target.value === '') {
      currentSearch = '';
      applyFilters();
    }
  });
});

// ========== CATEGORY FILTER ==========

/**
 * Filter products by category
 * @param {string} cat - category name
 */
const filterCategory = (cat) => {
  currentCategory = cat;
  currentSearch = '';
  document.getElementById('searchInput').value = '';
  updateCategoryUI(cat);
  applyFilters();
  updateSectionTitle();
  // Scroll to products
  document.getElementById('sectionHeader').scrollIntoView({ behavior: 'smooth', block: 'start' });
};

/** Update active category highlight */
const updateCategoryUI = (active) => {
  document.querySelectorAll('.category-item').forEach(el => {
    el.classList.remove('active');
    if (el.querySelector('span')?.textContent === active) el.classList.add('active');
  });
};

// ========== SORT ==========

/** Sort products based on select value */
const sortProducts = () => {
  currentSort = document.getElementById('sortSelect').value;
  applyFilters();
};

// ========== FILTER + SORT ENGINE ==========

/** Apply all active filters and sort, then re-render */
const applyFilters = () => {
  let filtered = [...products];

  // Filter by category
  if (currentCategory !== 'All') {
    filtered = filtered.filter(p => p.category === currentCategory);
  }

  // Filter by search query
  if (currentSearch) {
    filtered = filtered.filter(p =>
      p.title.toLowerCase().includes(currentSearch) ||
      p.brand.toLowerCase().includes(currentSearch) ||
      p.category.toLowerCase().includes(currentSearch)
    );
  }

  // Sort
  if (currentSort === 'price-asc') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (currentSort === 'price-desc') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (currentSort === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  renderProducts(filtered);
};

/** Update section title based on current state */
const updateSectionTitle = () => {
  const titleEl = document.getElementById('sectionTitle');
  if (!titleEl) return;
  if (currentSearch) {
    titleEl.textContent = `🔍 Results for "${currentSearch}"`;
  } else if (currentCategory !== 'All') {
    titleEl.textContent = `📦 ${currentCategory}`;
  } else {
    titleEl.textContent = '🔥 All Products';
  }
};

// ========== HERO SLIDER ==========

/** Initialize slider dots and auto-play */
const initSlider = () => {
  const slides = document.querySelectorAll('.slide');
  const dotsContainer = document.getElementById('sliderDots');

  // Create dots
  slides.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  });

  // Auto-slide every 3 seconds
  sliderInterval = setInterval(() => changeSlide(1), 3000);
};

/**
 * Change slide by direction
 * @param {number} dir - +1 for next, -1 for prev
 */
const changeSlide = (dir) => {
  const slides = document.querySelectorAll('.slide');
  currentSlide = (currentSlide + dir + slides.length) % slides.length;
  goToSlide(currentSlide);
  resetSliderTimer();
};

/**
 * Jump to specific slide
 * @param {number} index
 */
const goToSlide = (index) => {
  currentSlide = index;
  const container = document.getElementById('slidesContainer');
  container.style.transform = `translateX(-${index * 100}%)`;

  document.querySelectorAll('.dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });
};

/** Reset auto-slide timer after manual navigation */
const resetSliderTimer = () => {
  clearInterval(sliderInterval);
  sliderInterval = setInterval(() => changeSlide(1), 3000);
};

// ========== DARK MODE ==========

/** Toggle between light and dark mode */
const toggleDark = () => {
  document.body.classList.toggle('dark-mode');
  document.body.classList.toggle('light-mode');
  const isDark = document.body.classList.contains('dark-mode');
  localStorage.setItem('flipmart_dark', isDark);

  // Update icon
  const icon = document.querySelector('#darkToggle i');
  if (icon) icon.className = isDark ? 'fa fa-sun' : 'fa fa-moon';
};

/** Load saved dark mode preference */
const loadDarkMode = () => {
  const isDark = localStorage.getItem('flipmart_dark') === 'true';
  if (isDark) {
    document.body.classList.add('dark-mode');
    document.body.classList.remove('light-mode');
    const icon = document.querySelector('#darkToggle i');
    if (icon) icon.className = 'fa fa-sun';
  }
};

// ========== MOBILE SEARCH TOGGLE ==========
const toggleMobileSearch = () => {
  const ms = document.getElementById('mobileSearch');
  if (ms.style.display === 'flex') {
    ms.style.display = 'none';
  } else {
    ms.style.display = 'flex';
    document.getElementById('mobileSearchInput').focus();
  }
};

// ========== QUICK VIEW (simple alert for now) ==========
const quickView = (id) => {
  const p = products.find(pr => pr.id === id);
  if (!p) return;
  showToast(`👁️ ${p.brand} – ₹${p.price.toLocaleString()}`);
};

// ========== TOAST NOTIFICATION ==========

let toastTimer;
/**
 * Show toast notification
 * @param {string} msg - message to display
 */
const showToast = (msg) => {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
};
