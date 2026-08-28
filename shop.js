/* ==========================================================================
   NEXUS GEAR — SHOP PAGE ADVANCED FILTER & STATE ENGINE
   ========================================================================== */

const SHOP_PRODUCTS = [
  {
    id: 'p1',
    name: 'Nexus Pro Gaming Chair',
    category: 'chairs',
    brand: 'Logitech G',
    color: 'black',
    price: 249.99,
    rating: 5,
    reviews: 128,
    image: 'images/product_chair_1784630984724.png',
    date: '2024-05-01',
    desc: 'Ergonomic racing seat with high-density foam padding and 4D lumbar support.'
  },
  {
    id: 'p2',
    name: 'Nexus Mechanical Keyboard',
    category: 'keyboards',
    brand: 'Corsair',
    color: 'red',
    price: 129.99,
    rating: 5,
    reviews: 98,
    image: 'images/cat_keyboard_1784630950344.png',
    date: '2024-05-10',
    desc: 'Custom red switch mechanical keyboard with per-key RGB lighting and aluminum chassis.'
  },
  {
    id: 'p3',
    name: 'Nexus X1 Gaming Mouse',
    category: 'mice',
    brand: 'Razer',
    color: 'black',
    price: 49.99,
    rating: 5,
    reviews: 220,
    image: 'images/spotlight_mouse_1784630934256.png',
    date: '2024-05-15',
    desc: '62g ultralight honeycomb wireless gaming mouse with 26K DPI optical sensor.'
  },
  {
    id: 'p4',
    name: 'Nexus Streaming Mic',
    category: 'mics',
    brand: 'SteelSeries',
    color: 'black',
    price: 99.99,
    rating: 4,
    reviews: 175,
    image: 'images/product_mic_1784631033051.png',
    date: '2024-04-20',
    desc: 'Studio-grade USB condenser microphone with cardioid pickup pattern and LED ring.'
  },
  {
    id: 'p5',
    name: 'Nexus RGB PC Case',
    category: 'cases',
    brand: 'MSI',
    color: 'red',
    price: 159.99,
    rating: 5,
    reviews: 64,
    image: 'images/media__1784630805019.png',
    date: '2024-05-12',
    desc: 'Mid-tower ATX gaming case with dual tempered glass panels and 4 pre-installed ARGB fans.'
  },
  {
    id: 'p6',
    name: 'Nexus Elite Controller',
    category: 'controllers',
    brand: 'ASUS',
    color: 'black',
    price: 89.99,
    rating: 5,
    reviews: 80,
    image: 'images/cat_controller_1784630966997.png',
    date: '2024-03-30',
    desc: 'Wireless esports game controller featuring hall-effect magnetic triggers and remappable back paddles.'
  },
  {
    id: 'p7',
    name: 'Nexus Gaming Desk',
    category: 'desks',
    brand: 'HyperX',
    color: 'black',
    price: 199.99,
    rating: 4,
    reviews: 45,
    image: 'images/product_chair_1784630984724.png',
    date: '2024-02-15',
    desc: 'Carbon fiber textured gaming desk with integrated RGB lighting strips and cable management tray.'
  },
  {
    id: 'p8',
    name: 'Nexus Wireless Headset',
    category: 'headsets',
    brand: 'Logitech G',
    color: 'red',
    price: 99.99,
    rating: 5,
    reviews: 110,
    image: 'images/hero_gaming_headset_1784630917493.png',
    date: '2024-05-18',
    desc: '2.4GHz low-latency wireless gaming headset with 50mm neodymium drivers and detachable boom mic.'
  }
];

// STATE MANAGEMENT
const ShopState = {
  category: 'all',
  maxPrice: 300,
  brands: [],
  color: 'all',
  minRating: 0,
  sortBy: 'featured',
  viewMode: 'grid', // 'grid' or 'list'
  currentPage: 1,
  pageSize: 6,
  recentlyViewed: ['p8', 'p3', 'p2']
};

function applyFilters() {
  let result = SHOP_PRODUCTS.filter(p => {
    // Category Filter
    if (ShopState.category !== 'all' && p.category !== ShopState.category) return false;
    
    // Price Filter
    if (p.price > ShopState.maxPrice) return false;

    // Brand Filter
    if (ShopState.brands.length > 0 && !ShopState.brands.includes(p.brand)) return false;

    // Color Filter
    if (ShopState.color !== 'all' && p.color !== ShopState.color) return false;

    // Rating Filter
    if (p.rating < ShopState.minRating) return false;

    return true;
  });

  // Sorting Logic
  if (ShopState.sortBy === 'price-low') {
    result.sort((a, b) => a.price - b.price);
  } else if (ShopState.sortBy === 'price-high') {
    result.sort((a, b) => b.price - a.price);
  } else if (ShopState.sortBy === 'rating') {
    result.sort((a, b) => b.rating - a.rating);
  } else if (ShopState.sortBy === 'newest') {
    result.sort((a, b) => new Date(b.date) - new Date(a.date));
  }

  return result;
}

function renderShopGrid() {
  const container = document.getElementById('shop-product-grid');
  const countEl = document.getElementById('results-count');
  if (!container) return;

  const filtered = applyFilters();

  if (countEl) countEl.textContent = `Showing 1–${Math.min(filtered.length, ShopState.pageSize)} of ${filtered.length} products`;

  if (filtered.length === 0) {
    container.innerHTML = `<div style="grid-column: 1 / -1; text-align: center; padding: 60px; color: var(--text-muted);">
      <h3 style="font-size: 20px; font-weight: 700; margin-bottom: 8px;">No Products Found</h3>
      <p>Try resetting your filter parameters to see more gaming gear.</p>
    </div>`;
    return;
  }

  // Pagination Slice
  const startIndex = (ShopState.currentPage - 1) * ShopState.pageSize;
  const paginated = filtered.slice(startIndex, startIndex + ShopState.pageSize);

  if (ShopState.viewMode === 'grid') {
    container.className = 'grid grid-cols-3';
    container.innerHTML = paginated.map(p => renderProductCard(p)).join('');
  } else {
    container.className = 'flex flex-col gap-16';
    container.innerHTML = paginated.map(p => renderListProductCard(p)).join('');
  }

  renderPagination(Math.ceil(filtered.length / ShopState.pageSize));
}

function renderListProductCard(p) {
  const isWishlist = AppState.wishlist.includes(p.id);
  return `
    <div class="card-product card-product-list-view">
      ${p.badge ? `<div class="badge-tag">${p.badge}</div>` : ''}
      <div class="card-product-img-wrapper" onclick="openQuickView('${p.id}'); trackRecentlyViewed('${p.id}');">
        <img src="${p.image}" alt="${p.name}" class="card-product-img">
        <span class="quick-view-trigger">Quick View</span>
      </div>
      <div style="display: flex; flex-direction: column; justify-content: center;">
        <div style="display: flex; justify-content: space-between; align-items: flex-start;">
          <div>
            <div style="font-size: 11px; font-weight: 800; color: var(--color-primary); text-transform: uppercase; margin-bottom: 4px;">${p.brand}</div>
            <h3 class="card-product-title" style="font-size: 18px; font-weight: 700;">${p.name}</h3>
          </div>
          <button class="card-wishlist ${isWishlist ? 'active' : ''}" onclick="toggleWishlist('${p.id}'); this.classList.toggle('active');">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="${isWishlist ? '#FF1E27' : 'none'}" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
        </div>
        
        <div class="rating-row" style="margin-top: 4px; margin-bottom: 4px;">
          <div class="stars">
            ${'★'.repeat(Math.round(p.rating))}${'☆'.repeat(5 - Math.round(p.rating))}
          </div>
          <span class="rating-value">${p.rating.toFixed(1)}</span>
          <span class="rating-count">(${p.reviews} Reviews)</span>
        </div>
        
        <p style="font-size: 14px; color: var(--text-muted); margin: 6px 0 12px 0; line-height: 1.5;">${p.desc}</p>
        
        <div style="display: flex; align-items: center; justify-content: space-between;">
          <div class="price-row" style="margin-top: 0; gap: 8px;">
            ${p.badge === '25% OFF' && p.oldPrice ? `<span class="price-before" style="font-size: 16px;">$${p.oldPrice.toFixed(2)}</span>` : ''}
            <span class="price" style="font-size: 22px;">$${p.price.toFixed(2)}</span>
          </div>
          <button onclick="addToCart('${p.id}')" class="btn btn-primary btn-md">Add to Cart 🛒</button>
        </div>
      </div>
    </div>
  `;
}

function renderPagination(totalPages) {
  const container = document.getElementById('shop-pagination');
  if (!container) return;

  if (totalPages <= 1) {
    container.innerHTML = '';
    return;
  }

  let html = `<button class="page-link" onclick="changePage(${ShopState.currentPage - 1})" ${ShopState.currentPage === 1 ? 'disabled style="opacity:0.4"' : ''}>←</button>`;

  for (let i = 1; i <= totalPages; i++) {
    html += `<button class="page-link ${ShopState.currentPage === i ? 'active' : ''}" onclick="changePage(${i})">${i}</button>`;
  }

  html += `<button class="page-link" onclick="changePage(${ShopState.currentPage + 1})" ${ShopState.currentPage === totalPages ? 'disabled style="opacity:0.4"' : ''}>→</button>`;

  container.innerHTML = html;
}

function changePage(page) {
  ShopState.currentPage = page;
  renderShopGrid();
  window.scrollTo({ top: 400, behavior: 'smooth' });
}

function trackRecentlyViewed(productId) {
  if (!ShopState.recentlyViewed.includes(productId)) {
    ShopState.recentlyViewed.unshift(productId);
    if (ShopState.recentlyViewed.length > 4) ShopState.recentlyViewed.pop();
    renderRecentlyViewed();
  }
}

function renderRecentlyViewed() {
  const container = document.getElementById('recently-viewed-grid');
  if (!container) return;

  const items = ShopState.recentlyViewed.map(id => SHOP_PRODUCTS.find(p => p.id === id)).filter(Boolean);
  container.innerHTML = items.map(p => renderProductCard(p)).join('');
}

// EVENT LISTENERS & FILTER BINDINGS
document.addEventListener('DOMContentLoaded', () => {
  renderShopGrid();
  renderRecentlyViewed();

  // Price Slider Binding
  const priceSlider = document.getElementById('price-range');
  const priceVal = document.getElementById('price-max-val');
  if (priceSlider && priceVal) {
    priceSlider.oninput = (e) => {
      ShopState.maxPrice = parseFloat(e.target.value);
      priceVal.textContent = `$${ShopState.maxPrice}`;
      ShopState.currentPage = 1;
      renderShopGrid();
    };
  }

  // Brand Checkboxes Binding
  document.querySelectorAll('.brand-filter-cb').forEach(cb => {
    cb.onchange = () => {
      ShopState.brands = Array.from(document.querySelectorAll('.brand-filter-cb:checked')).map(c => c.value);
      ShopState.currentPage = 1;
      renderShopGrid();
    };
  });

  // Sort Dropdown Binding
  const sortSelect = document.getElementById('shop-sort-select');
  if (sortSelect) {
    sortSelect.onchange = (e) => {
      ShopState.sortBy = e.target.value;
      renderShopGrid();
    };
  }
});

function setViewMode(mode) {
  ShopState.viewMode = mode;
  document.getElementById('view-grid-btn').classList.toggle('active', mode === 'grid');
  document.getElementById('view-list-btn').classList.toggle('active', mode === 'list');
  renderShopGrid();
}
