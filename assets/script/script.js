// Cart State Management
const cartState = {
  items: [], // { index, name, category, price, quantity, thumbnail }
  total: 0
};

// Products data
let productsData = [
  {
    "image": {
      "thumbnail": "./assets/images/image-waffle-thumbnail.jpg",
      "mobile": "./assets/images/image-waffle-mobile.jpg",
      "tablet": "./assets/images/image-waffle-tablet.jpg",
      "desktop": "./assets/images/image-waffle-desktop.jpg"
    },
    "name": "Waffle with Berries",
    "category": "Waffle",
    "price": 6.50
  },
  {
    "image": {
      "thumbnail": "./assets/images/image-creme-brulee-thumbnail.jpg",
      "mobile": "./assets/images/image-creme-brulee-mobile.jpg",
      "tablet": "./assets/images/image-creme-brulee-tablet.jpg",
      "desktop": "./assets/images/image-creme-brulee-desktop.jpg"
    },
    "name": "Vanilla Bean Crème Brûlée",
    "category": "Crème Brûlée",
    "price": 7.00
  },
  {
    "image": {
      "thumbnail": "./assets/images/image-macaron-thumbnail.jpg",
      "mobile": "./assets/images/image-macaron-mobile.jpg",
      "tablet": "./assets/images/image-macaron-tablet.jpg",
      "desktop": "./assets/images/image-macaron-desktop.jpg"
    },
    "name": "Macaron Mix of Five",
    "category": "Macaron",
    "price": 8.00
  },
  {
    "image": {
      "thumbnail": "./assets/images/image-tiramisu-thumbnail.jpg",
      "mobile": "./assets/images/image-tiramisu-mobile.jpg",
      "tablet": "./assets/images/image-tiramisu-tablet.jpg",
      "desktop": "./assets/images/image-tiramisu-desktop.jpg"
    },
    "name": "Classic Tiramisu",
    "category": "Tiramisu",
    "price": 5.50
  },
  {
    "image": {
      "thumbnail": "./assets/images/image-baklava-thumbnail.jpg",
      "mobile": "./assets/images/image-baklava-mobile.jpg",
      "tablet": "./assets/images/image-baklava-tablet.jpg",
      "desktop": "./assets/images/image-baklava-desktop.jpg"
    },
    "name": "Pistachio Baklava",
    "category": "Baklava",
    "price": 4.00
  },
  {
    "image": {
      "thumbnail": "./assets/images/image-meringue-thumbnail.jpg",
      "mobile": "./assets/images/image-meringue-mobile.jpg",
      "tablet": "./assets/images/image-meringue-tablet.jpg",
      "desktop": "./assets/images/image-meringue-desktop.jpg"
    },
    "name": "Lemon Meringue Pie",
    "category": "Pie",
    "price": 5.00
  },
  {
    "image": {
      "thumbnail": "./assets/images/image-cake-thumbnail.jpg",
      "mobile": "./assets/images/image-cake-mobile.jpg",
      "tablet": "./assets/images/image-cake-tablet.jpg",
      "desktop": "./assets/images/image-cake-desktop.jpg"
    },
    "name": "Red Velvet Cake",
    "category": "Cake",
    "price": 4.50
  },
  {
    "image": {
      "thumbnail": "./assets/images/image-brownie-thumbnail.jpg",
      "mobile": "./assets/images/image-brownie-mobile.jpg",
      "tablet": "./assets/images/image-brownie-tablet.jpg",
      "desktop": "./assets/images/image-brownie-desktop.jpg"
    },
    "name": "Salted Caramel Brownie",
    "category": "Brownie",
    "price": 4.50
  },
  {
    "image": {
      "thumbnail": "./assets/images/image-panna-cotta-thumbnail.jpg",
      "mobile": "./assets/images/image-panna-cotta-mobile.jpg",
      "tablet": "./assets/images/image-panna-cotta-tablet.jpg",
      "desktop": "./assets/images/image-panna-cotta-desktop.jpg"
    },
    "name": "Vanilla Panna Cotta",
    "category": "Panna Cotta",
    "price": 6.50
  }
];

// Initialize the application
async function init() {
  renderProducts();
  setupEventListeners();
}

// Render products dynamically
function renderProducts() {
  const productsGrid = document.getElementById('productsGrid');
  productsGrid.innerHTML = '';

  productsData.forEach((product, index) => {
    const productCard = document.createElement('div');
    productCard.className = 'product-card';
    productCard.innerHTML = `
      <div class="product-image-container" id="imageContainer-${index}">
        <picture>
          <source media="(min-width: 1440px)" srcset="${product.image.desktop}">
          <source media="(min-width: 768px)" srcset="${product.image.tablet}">
          <source media="(min-width: 375px)" srcset="${product.image.mobile}">
          <img src="${product.image.mobile}" alt="${product.name}" class="product-image">
        </picture>
        
        <button class="product-add-btn" id="addBtn-${index}" onclick="addToCart(${index})">
          <img src="./assets/images/icon-add-to-cart.svg" alt="Add to cart">
          <span>Add to Cart</span>
        </button>
        
        <div class="product-quantity-control" id="quantityControl-${index}">
          <button class="quantity-btn" onclick="decrementQuantity(${index})" aria-label="Decrease quantity">
            <img src="./assets/images/icon-decrement-quantity.svg" alt="Decrease">
          </button>
          <span class="quantity-value" id="quantity-${index}">1</span>
          <button class="quantity-btn" onclick="incrementQuantity(${index})" aria-label="Increase quantity">
            <img src="./assets/images/icon-increment-quantity.svg" alt="Increase">
          </button>
        </div>
      </div>
      
      <div class="product-info">
        <p class="product-category">${product.category}</p>
        <h3 class="product-name">${product.name}</h3>
        <p class="product-price">$${product.price.toFixed(2)}</p>
      </div>
    `;
    
    productsGrid.appendChild(productCard);
  });
}

// Add item to cart
function addToCart(index) {
  const product = productsData[index];
  
  // Check if item already exists in cart
  const existingItem = cartState.items.find(item => item.index === index);
  
  if (existingItem) {
    existingItem.quantity++;
  } else {
    cartState.items.push({
      index: index,
      name: product.name,
      category: product.category,
      price: product.price,
      quantity: 1,
      thumbnail: product.image.thumbnail
    });
  }
  
  // Update UI
  toggleProductUI(index, true);
  updateQuantityDisplay(index);
  updateCart();
}

// Increment quantity
function incrementQuantity(index) {
  const item = cartState.items.find(item => item.index === index);
  if (item) {
    item.quantity++;
    updateQuantityDisplay(index);
    updateCart();
  }
}

// Decrement quantity
function decrementQuantity(index) {
  const item = cartState.items.find(item => item.index === index);
  if (item) {
    item.quantity--;
    if (item.quantity === 0) {
      removeFromCart(index);
    } else {
      updateQuantityDisplay(index);
      updateCart();
    }
  }
}

// Remove item from cart
function removeFromCart(index) {
  cartState.items = cartState.items.filter(item => item.index !== index);
  toggleProductUI(index, false);
  updateCart();
}

// Toggle product UI between add button and quantity control
function toggleProductUI(index, showQuantityControl) {
  const addBtn = document.getElementById(`addBtn-${index}`);
  const quantityControl = document.getElementById(`quantityControl-${index}`);
  const imageContainer = document.getElementById(`imageContainer-${index}`);
  
  if (showQuantityControl) {
    addBtn.style.display = 'none';
    quantityControl.classList.add('active');
    imageContainer.classList.add('active');
  } else {
    addBtn.style.display = 'flex';
    quantityControl.classList.remove('active');
    imageContainer.classList.remove('active');
  }
}

// Update quantity display
function updateQuantityDisplay(index) {
  const item = cartState.items.find(item => item.index === index);
  const quantityElement = document.getElementById(`quantity-${index}`);
  if (item && quantityElement) {
    quantityElement.textContent = item.quantity;
  }
}

// Update cart display
function updateCart() {
  const cartCount = cartState.items.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartState.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  // Update cart count
  document.getElementById('cartCount').textContent = cartCount;
  
  // Update total
  cartState.total = cartTotal;
  document.getElementById('cartTotal').textContent = `$${cartTotal.toFixed(2)}`;
  
  // Show/hide cart content
  const cartEmpty = document.getElementById('cartEmpty');
  const cartContent = document.getElementById('cartContent');
  
  if (cartState.items.length === 0) {
    cartEmpty.style.display = 'block';
    cartContent.style.display = 'none';
  } else {
    cartEmpty.style.display = 'none';
    cartContent.style.display = 'block';
    renderCartItems();
  }
}

// Render cart items
function renderCartItems() {
  const cartItems = document.getElementById('cartItems');
  cartItems.innerHTML = '';
  
  cartState.items.forEach(item => {
    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
    cartItem.innerHTML = `
      <div class="cart-item-info">
        <p class="cart-item-name">${item.name}</p>
        <div class="cart-item-details">
          <span class="cart-item-quantity">${item.quantity}x</span>
          <span class="cart-item-price">@ $${item.price.toFixed(2)}</span>
          <span class="cart-item-total">$${(item.price * item.quantity).toFixed(2)}</span>
        </div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${item.index})" aria-label="Remove item">
        <img src="./assets/images/icon-remove-item.svg" alt="Remove">
      </button>
    `;
    cartItems.appendChild(cartItem);
  });
}

// Show order confirmation popup
function showOrderConfirmation() {
  const popupOverlay = document.getElementById('popupOverlay');
  const popupItems = document.getElementById('popupItems');
  const popupTotal = document.getElementById('popupTotal');
  
  // Render popup items
  popupItems.innerHTML = '';
  cartState.items.forEach(item => {
    const popupItem = document.createElement('div');
    popupItem.className = 'popup-item';
    popupItem.innerHTML = `
      <img src="${item.thumbnail}" alt="${item.name}" class="popup-item-image">
      <div class="popup-item-info">
        <p class="popup-item-name">${item.name}</p>
        <div class="popup-item-details">
          <span class="popup-item-quantity">${item.quantity}x</span>
          <span class="popup-item-price">@ $${item.price.toFixed(2)}</span>
        </div>
      </div>
      <span class="popup-item-total">$${(item.price * item.quantity).toFixed(2)}</span>
    `;
    popupItems.appendChild(popupItem);
  });
  
  // Update popup total
  popupTotal.textContent = `$${cartState.total.toFixed(2)}`;
  
  // Show popup
  popupOverlay.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

// Start new order (reset cart)
function startNewOrder() {
  // Reset cart state
  cartState.items.forEach(item => {
    toggleProductUI(item.index, false);
  });
  
  cartState.items = [];
  cartState.total = 0;
  
  // Update UI
  updateCart();
  
  // Hide popup
  const popupOverlay = document.getElementById('popupOverlay');
  popupOverlay.style.display = 'none';
  document.body.style.overflow = 'auto';
}

// Setup event listeners
function setupEventListeners() {
  // Confirm order button
  document.getElementById('confirmOrderBtn').addEventListener('click', showOrderConfirmation);
  
  // Start new order button
  document.getElementById('startNewOrderBtn').addEventListener('click', startNewOrder);
  
  // Close popup when clicking outside
  document.getElementById('popupOverlay').addEventListener('click', (e) => {
    if (e.target.id === 'popupOverlay') {
      startNewOrder();
    }
  });
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);