/* ==========================================================================
   NEXUS GEAR — PRODUCT DETAILS INTERACTIVE ENGINE
   ========================================================================== */

const CURRENT_PRODUCT = {
  id: 'p8',
  name: 'Nexus Wireless Gaming Headset (Esports Edition)',
  category: 'Headsets & Audio',
  sku: 'NX-HEADSET-71-PRO',
  price: 99.99,
  originalPrice: 139.99,
  discount: '-28% OFF',
  rating: 5,
  reviews: 110,
  stock: 'In Stock',
  description: 'The Nexus Wireless Gaming Headset delivers tournament-ready audio with low-latency 2.4GHz wireless connectivity and custom 50mm neodymium drivers. Designed for marathon gaming sessions with memory foam ear cushions and an ultra-lightweight frame.',
  images: [
    'images/hero_gaming_headset_1784630917493.png',
    'images/cat_headset_1784631016253.png',
    'images/cat_controller_1784630966997.png'
  ],
  colors: ['Obsidian Black', 'Cyber Red', 'Pure White'],
  sizes: ['Standard Fit', 'XL Memory Foam', 'Leatherette Pro']
};

let detailQty = 1;
let selectedSize = 'Standard Fit';

function switchMainImage(thumbEl, imgSrc) {
  document.querySelectorAll('.thumb-item').forEach(t => t.classList.remove('active'));
  thumbEl.classList.add('active');

  const mainImg = document.getElementById('main-product-img');
  if (mainImg) {
    mainImg.style.opacity = '0';
    setTimeout(() => {
      mainImg.src = imgSrc;
      mainImg.style.opacity = '1';
    }, 150);
  }
}

function updateDetailQty(delta) {
  detailQty = Math.max(1, detailQty + delta);
  const qtyVal = document.getElementById('detail-qty-val');
  if (qtyVal) qtyVal.textContent = detailQty;
}

function selectSize(btnEl, sizeName) {
  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
  btnEl.classList.add('active');
  selectedSize = sizeName;
}

function switchTab(tabId) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

  document.getElementById(`tab-btn-${tabId}`).classList.add('active');
  document.getElementById(`tab-content-${tabId}`).classList.add('active');
}

function handleAddToCart() {
  const item = {
    id: CURRENT_PRODUCT.id,
    name: `${CURRENT_PRODUCT.name} (${selectedSize})`,
    price: CURRENT_PRODUCT.price,
    qty: detailQty,
    image: CURRENT_PRODUCT.images[0]
  };

  const existing = AppState.cart.find(c => c.id === item.id);
  if (existing) {
    existing.qty += detailQty;
  } else {
    AppState.cart.push(item);
  }

  showToast(`Added ${detailQty}x "${CURRENT_PRODUCT.name}" to Cart! 🛒`);
  updateCartUI();
  openDrawer('cart-drawer');
}

function handleBuyNow() {
  handleAddToCart();
  showToast('Redirecting to Secure Checkout...');
}

// RENDER RELATED PRODUCTS
function renderRelatedProducts() {
  const container = document.getElementById('related-products-grid');
  if (!container) return;

  const related = PRODUCTS_DATA.filter(p => p.id !== CURRENT_PRODUCT.id).slice(0, 4);
  container.innerHTML = related.map(p => renderProductCard(p)).join('');
}

document.addEventListener('DOMContentLoaded', () => {
  renderRelatedProducts();

  // IMAGE ZOOM HOVER LENS
  const viewport = document.getElementById('main-image-viewport');
  const img = document.getElementById('main-product-img');

  if (viewport && img) {
    viewport.addEventListener('mousemove', (e) => {
      const rect = viewport.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width * 100;
      const y = (e.clientY - rect.top) / rect.height * 100;
      img.style.transformOrigin = `${x}% ${y}%`;
    });
  }
});
