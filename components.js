/* ==========================================================================
   NEXUS GEAR — GLOBAL COMPONENT & STATE ENGINE
   ========================================================================== */

const PRODUCTS_DATA = [
  // CHAIRS
  {
    id: 'p1',
    name: 'AndaSeat Novis Series Grey Chair',
    category: 'chairs',
    price: 199.99,
    oldPrice: 249.99,
    image: 'images/chairs/AndaSeat-Novis-Series-Grey-1.png.webp',
    stars: 5,
    rating: 4.8,
    reviews: 24,
    badge: 'NEW',
    desc: 'Premium high-density memory foam padding, gray fabric upholstery, adjustable 3D armrests, and 160-degree recline.'
  },
  {
    id: 'p2',
    name: 'Luna Ergonomic Black & Red Chair',
    category: 'chairs',
    price: 149.99,
    oldPrice: 199.99,
    image: 'images/chairs/Luna-Black-and-Red-1.png.webp',
    stars: 4,
    rating: 4.5,
    reviews: 18,
    badge: '25% OFF',
    desc: 'Ergonomic lumbar support, racing-style PU leather design, robust star-base, and dynamic backtilt control.'
  },
  {
    id: 'p3',
    name: 'Luna Black & Blue Leather Chair',
    category: 'chairs',
    price: 159.99,
    oldPrice: 199.99,
    image: 'images/chairs/Luna-Black-Blue-Leather-1.png.webp',
    stars: 5,
    rating: 4.7,
    reviews: 12,
    badge: null,
    desc: 'Synthetic blue-accented leather upholstery, high-back comfort frame, silent casters, and Class-4 gas lift support.'
  },
  {
    id: 'p4',
    name: 'Luna Grey Fabric Esports Chair',
    category: 'chairs',
    price: 169.99,
    oldPrice: 209.99,
    image: 'images/chairs/Luna-Grey-Fabic-1.png.webp',
    stars: 5,
    rating: 4.9,
    reviews: 31,
    badge: null,
    desc: 'Highly breathable mesh fabric seat, lumbar and cervical support cushions, adjustable height and tension control.'
  },
  // DESKS
  {
    id: 'p5',
    name: 'AndaSeat Wind Seeker Electric Desk',
    category: 'desks',
    price: 279.99,
    oldPrice: 329.99,
    image: 'images/desk/AndaSeat-Wind-Seeker-Electric-Gaming-Desk-1.png.webp',
    stars: 5,
    rating: 4.8,
    reviews: 15,
    badge: null,
    desc: 'Electric motor height-adjustable frame, carbon fiber textured desktop, integrated headphone hook and cup holder.'
  },
  {
    id: 'p6',
    name: 'AndaSeat Xtreme Series 1.6m Desk',
    category: 'desks',
    price: 219.99,
    oldPrice: 259.99,
    image: 'images/desk/AndaSeat-Xtreme-Series-1.6m-Desk-White-1.png.webp',
    stars: 4,
    rating: 4.6,
    reviews: 9,
    badge: null,
    desc: 'Large 1.6m heavy-duty steel leg framing, custom cable routing channel, and matte white surface finish.'
  },
  {
    id: 'p7',
    name: 'Arozzi Arena Black & Red Desk',
    category: 'desks',
    price: 249.99,
    oldPrice: 299.99,
    image: 'images/desk/Arozzi-Arena-Black-and-Red-Desk-1.png.webp',
    stars: 5,
    rating: 4.9,
    reviews: 42,
    badge: null,
    desc: 'Full-surface water-resistant micro-fiber mousepad desktop, cable management net, and adjustable solid metal legs.'
  },
  {
    id: 'p8',
    name: 'Arozzi Arena Leggero Star Trek Desk',
    category: 'desks',
    price: 259.99,
    oldPrice: 309.99,
    image: 'images/desk/Arozzi-Arena-Leggero-Star-Trek-Edition-1.jpg.webp',
    stars: 5,
    rating: 5.0,
    reviews: 7,
    badge: null,
    desc: 'Official Star Trek licensing graphics, compact ergonomic desk footprint, full-surface custom pad cover.'
  },
  {
    id: 'p9',
    name: 'Arozzi Arena Pure Black Desk',
    category: 'desks',
    price: 189.99,
    oldPrice: 229.99,
    image: 'images/desk/Untitled-1.png.webp',
    stars: 4,
    rating: 4.4,
    reviews: 16,
    badge: null,
    desc: 'Minimalist matte black styling, heavy-duty frame stability, and smart wire management cutouts.'
  },
  // HEADPHONES (HEADSETS)
  {
    id: 'p10',
    name: 'Arozzi Aria Gaming Headset',
    category: 'headsets',
    price: 74.99,
    oldPrice: 99.99,
    image: 'images/headphones/Arozzi-Gaming-Headset-1.png.webp',
    stars: 4,
    rating: 4.3,
    reviews: 14,
    badge: '25% OFF',
    desc: '50mm audio drivers, aluminum construction frame, detachable boom microphone, and inline mute remote control.'
  },
  {
    id: 'p11',
    name: 'Edifier G35 RGB Gaming Headset',
    category: 'headsets',
    price: 59.99,
    oldPrice: 79.99,
    image: 'images/headphones/Edifier-G35.png.webp',
    stars: 4,
    rating: 4.5,
    reviews: 28,
    badge: '25% OFF',
    desc: '7.1 virtual surround audio precision, dynamic RGB backlighting effects, and noise-cancelling microphone capsule.'
  },
  {
    id: 'p12',
    name: 'Edifier G5BT Cat Ear Headset',
    category: 'headsets',
    price: 99.99,
    oldPrice: 129.99,
    image: 'images/headphones/G5BT-CAT-1.png.webp',
    stars: 5,
    rating: 4.9,
    reviews: 55,
    badge: 'NEW',
    desc: 'Magical glowing RGB cat ears, low-latency Bluetooth wireless mode, spatial 3D audio, and retractable mic.'
  },
  {
    id: 'p13',
    name: 'ASUS ROG Delta White Headset',
    category: 'headsets',
    price: 149.99,
    oldPrice: 179.99,
    image: 'images/headphones/ROG-Delta-White-Edition.png.webp',
    stars: 5,
    rating: 4.8,
    reviews: 36,
    badge: null,
    desc: 'Hi-Res ESS 9218 Quad-DAC audio resolution, circular rainbow RGB lighting ring, and ergonomic D-shaped earcups.'
  },
  {
    id: 'p14',
    name: 'ASUS ROG Strix Go ANC Headset',
    category: 'headsets',
    price: 169.99,
    oldPrice: 199.99,
    image: 'images/headphones/ROG-STRIX-GO-BT-BLUETOOTH.png.webp',
    stars: 5,
    rating: 4.7,
    reviews: 21,
    badge: null,
    desc: 'AI active noise-cancelling technology, Qualcomm aptX Adaptive audio codec, and ultra-lightweight travel-friendly build.'
  },
  // KEYBOARDS
  {
    id: 'p15',
    name: 'ASUS ROG Falchion 65% Keyboard',
    category: 'keyboards',
    price: 129.99,
    oldPrice: 149.99,
    image: 'images/keyboards/Asus-M601-ROG-FALCHION-Gaming-KB-1.png.webp',
    stars: 5,
    rating: 4.8,
    reviews: 48,
    badge: null,
    desc: '65% form factor, interactive touch panel bar, Cherry MX mechanical switches, and translucent keyboard cover.'
  },
  {
    id: 'p16',
    name: 'ASUS ROG Strix Scope NX Keyboard',
    category: 'keyboards',
    price: 109.99,
    oldPrice: 129.99,
    image: 'images/keyboards/Asus-ROG-Strix-Scope-NX-TKL-Gaming-KB-1.png.webp',
    stars: 4,
    rating: 4.6,
    reviews: 19,
    badge: null,
    desc: 'Tenkeyless TKL design, ROG NX mechanical switches, aircraft-grade aluminum top plate, and quick-toggle stealth key.'
  },
  {
    id: 'p17',
    name: 'Bloody B810RC Light Strike Keyboard',
    category: 'keyboards',
    price: 59.99,
    oldPrice: 79.99,
    image: 'images/keyboards/B810RC-3.png.webp',
    stars: 4,
    rating: 4.4,
    reviews: 32,
    badge: '25% OFF',
    desc: 'LK optical mechanical switch actuation, customizable water-resistant nano coating, and RGB backlighting.'
  },
  {
    id: 'p18',
    name: 'Razer Huntsman Mini 60% Keyboard',
    category: 'keyboards',
    price: 99.99,
    oldPrice: 119.99,
    image: 'images/keyboards/Razer-HuntsMan-Mini-Gaming-Keyboard.png.webp',
    stars: 5,
    rating: 4.9,
    reviews: 94,
    badge: null,
    desc: 'Razer optical switches, double-shot PBT keycaps with side-printed secondary legends, and onboard profile memory.'
  },
  // MICE
  {
    id: 'p19',
    name: 'Bloody R80 Wireless Gaming Mouse',
    category: 'mice',
    price: 49.99,
    oldPrice: 59.99,
    image: 'images/mouse/Bloody-R80-Gaming-Mouse-1.jpg',
    stars: 4,
    rating: 4.3,
    reviews: 17,
    badge: null,
    desc: 'Light Strike optical click detection, rechargeable lithium battery, metal X-Glide feet, and multi-core setup.'
  },
  {
    id: 'p20',
    name: 'Razer Basilisk V3 Pro Wireless Mouse',
    category: 'mice',
    price: 139.99,
    oldPrice: 159.99,
    image: 'images/mouse/Razer-Basilisk-V3-Pro-Wireless-Gaming-Mouse-800x800.jpg',
    stars: 5,
    rating: 4.9,
    reviews: 86,
    badge: 'NEW',
    desc: 'HyperScroll Tilt Wheel mechanism, 13-zone Chroma RGB underglow, Focus Pro 30K optical sensor, and wireless charging ready.'
  },
  {
    id: 'p21',
    name: 'Razer Goliathus Mobile Mouse Mat',
    category: 'mice',
    price: 19.99,
    oldPrice: 24.99,
    image: 'images/mouse/Razer-Goliathus-Mobile-Multicolor.png.webp',
    stars: 5,
    rating: 4.8,
    reviews: 112,
    badge: null,
    desc: 'Micro-textured cloth weave surface, ultra-thin 1.5mm flexible design, optimized for all mouse sensitivities.'
  },
  {
    id: 'p22',
    name: 'Razer Naga X Wired MMO Mouse',
    category: 'mice',
    price: 79.99,
    oldPrice: 89.99,
    image: 'images/mouse/Razer-Naga-X-Wired-MMO-Mouse-3-800x800.jpg',
    stars: 4,
    rating: 4.5,
    reviews: 29,
    badge: null,
    desc: '16 programmable buttons configuration, 85g mid-weight ergonomic design, 2nd-gen optical switches, and 5G sensor.'
  },
  {
    id: 'p23',
    name: 'Razer Viper V2 Pro White Edition',
    category: 'mice',
    price: 129.99,
    oldPrice: 149.99,
    image: 'images/mouse/Razer-Viper-V2-Pro-HyperSpeed-Wireless-Gaming-Mouse-White-4.png.webp',
    stars: 5,
    rating: 4.9,
    reviews: 104,
    badge: null,
    desc: 'Ultra-lightweight 58g esports design, Focus Pro 30K optical sensor, optical mouse switches Gen-3.'
  },
  // NEW CONTROLLERS
  {
    id: 'p24',
    name: '8BitDo Ultimate 2 Wireless Controller',
    category: 'controllers',
    price: 59.99,
    oldPrice: 69.99,
    image: 'images/controllers/8bitdo_ultimate_2.jpg',
    stars: 5,
    rating: 4.8,
    reviews: 34,
    badge: null,
    desc: 'Ultimate wireless controller for PC, Android, Steam Deck, and iOS. Includes multi-functional charging dock, Hall Effect sensing joysticks, and custom profile switch button.'
  },
  {
    id: 'p25',
    name: 'EasySMX X05 Pro Wireless Controller',
    category: 'controllers',
    price: 39.99,
    oldPrice: 49.99,
    image: 'images/controllers/easysmx_x05_pro.jpg',
    stars: 4,
    rating: 4.6,
    reviews: 21,
    badge: 'NEW',
    desc: 'Tri-mode wireless gaming controller with dual vibration motors, asymmetrical linear triggers, ergonomic grip texture, and obsidian black styling.'
  },
  {
    id: 'p26',
    name: 'GameSir G7 Pro Nioh 3 Edition',
    category: 'controllers',
    price: 69.99,
    oldPrice: 79.99,
    image: 'images/controllers/gamesir_g7_nioh_3.jpg',
    stars: 5,
    rating: 4.9,
    reviews: 15,
    badge: null,
    desc: 'Special custom Nioh 3 Edition styling, Hall Effect magnetic joysticks, tactile mechanical face buttons, and interchangeable faceplates.'
  },
  {
    id: 'p27',
    name: 'GameSir G7 Pro Wuchang Edition',
    category: 'controllers',
    price: 64.99,
    oldPrice: null,
    image: 'images/controllers/gamesir_g7_wuchang.jpg',
    stars: 5,
    rating: 4.9,
    reviews: 18,
    badge: null,
    desc: 'Exclusive Wuchang graphic art styling, wired esports grade low latency, microswitch triggers, and custom profile tuning companion app.'
  },
  {
    id: 'p28',
    name: 'GameSir Nova 2 Lite Wireless Controller',
    category: 'controllers',
    price: 29.99,
    oldPrice: 39.99,
    image: 'images/controllers/gamesir_nova_2_lite.jpg',
    stars: 4,
    rating: 4.5,
    reviews: 28,
    badge: '25% OFF',
    desc: 'Super value tri-mode wireless controller featuring high-precision Hall Effect joysticks, dual motor rumble, and long-lasting rechargeable battery.'
  },
  {
    id: 'p29',
    name: 'GameSir Kaleid Flux Wired Controller',
    category: 'controllers',
    price: 44.99,
    oldPrice: 49.99,
    image: 'images/controllers/gamesir_kaleid_flux.jpg',
    stars: 5,
    rating: 4.8,
    reviews: 42,
    badge: null,
    desc: 'Gorgeous transparent shell with integrated high-speed RGB neon lights, mechanical microswitches, and customized motion controls.'
  }
];

let cartState = JSON.parse(localStorage.getItem('cartState')) || [];

let wishlistState = JSON.parse(localStorage.getItem('wishlistState')) || [];

function saveState() {
  localStorage.setItem('cartState', JSON.stringify(cartState));
  localStorage.setItem('wishlistState', JSON.stringify(wishlistState));
  updateBadges();
  renderMiniCart();
}

function updateBadges() {
  const cartBadge = document.getElementById('cart-badge');
  const wishlistBadge = document.getElementById('wishlist-badge');

  if (cartBadge) cartBadge.textContent = cartState.reduce((sum, item) => sum + item.qty, 0);
  if (wishlistBadge) wishlistBadge.textContent = wishlistState.length;
}

function renderMiniCart() {
  const list = document.getElementById('mini-cart-items-list');
  const subtotalVal = document.getElementById('mini-cart-subtotal-val');
  if (!list) return;

  if (cartState.length === 0) {
    list.innerHTML = `<p style="text-align:center; color:var(--text-muted); font-size:12px; margin: 20px 0;">Your cart is empty.</p>`;
    if (subtotalVal) subtotalVal.textContent = '$0.00';
    return;
  }

  let subtotal = 0;
  list.innerHTML = cartState.slice(0, 3).map(item => {
    const product = PRODUCTS_DATA.find(p => p.id === item.productId);
    if (!product) return '';
    const priceTotal = product.price * item.qty;
    subtotal += priceTotal;
    return `
      <div class="mini-cart-item" style="display: flex; align-items: center; gap: 12px; padding: 10px 0; border-bottom: 1px solid rgba(0, 0, 0, 0.05);">
        <img src="${product.image}" alt="${product.name}" class="mini-cart-img" style="width: 44px; height: 44px; object-fit: contain; background: #F8F9FB; border-radius: 6px; padding: 2px;">
        <div class="mini-cart-detail" style="flex: 1; display: flex; flex-direction: column; gap: 2px;">
          <span class="mini-cart-name" style="font-size: 12px; font-weight: 700; color: #141416; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 170px; display: block;">${product.name}</span>
          <span class="mini-cart-qty-price" style="font-size: 11px; color: #64748B;">${item.qty} x $${product.price.toFixed(2)}</span>
        </div>
      </div>
    `;
  }).join('');

  let fullSubtotal = cartState.reduce((sum, item) => {
    const product = PRODUCTS_DATA.find(p => p.id === item.productId);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);

  if (subtotalVal) subtotalVal.textContent = `$${fullSubtotal.toFixed(2)}`;
}

document.addEventListener('DOMContentLoaded', () => {
  updateBadges();
  renderMiniCart();
});

function showToast(message) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <span style="color:var(--color-primary); font-weight:800;">⚡ SYSTEM:</span>
    <span>${message}</span>
  `;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(20px)';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function openDrawer(id) {
  const overlay = document.getElementById('overlay-backdrop');
  const drawer = document.getElementById(id);
  if (overlay) overlay.classList.add('open');
  if (drawer) drawer.classList.add('open');
  document.body.classList.add('modal-open');

  if (id === 'cart-drawer') renderCartDrawer();
  if (id === 'wishlist-drawer') renderWishlistDrawer();
}

function closeAllDrawers() {
  const overlay = document.getElementById('overlay-backdrop');
  if (overlay) overlay.classList.remove('open');
  document.querySelectorAll('.drawer, .modal-window, .search-modal').forEach(el => el.classList.remove('open'));
  document.body.classList.remove('modal-open');
}

function renderCartDrawer() {
  const body = document.getElementById('cart-drawer-body');
  if (!body) return;

  if (cartState.length === 0) {
    body.innerHTML = `<p style="text-align:center; color:var(--text-muted); margin-top:40px;">Your cart is empty.</p>`;
    document.getElementById('cart-subtotal').textContent = '$0.00';
    return;
  }

  let subtotal = 0;
  body.innerHTML = cartState.map(item => {
    const product = PRODUCTS_DATA.find(p => p.id === item.productId);
    if (!product) return '';

    const priceTotal = product.price * item.qty;
    subtotal += priceTotal;

    return `
      <div class="drawer-item">
        <img src="${product.image}" alt="${product.name}" class="drawer-item-img">
        <div class="drawer-item-info">
          <div class="drawer-item-title">${product.name}</div>
          <div class="drawer-item-price">$${product.price}</div>
          <div class="quantity-controls">
            <button class="qty-btn" onclick="updateQty('${product.id}', -1)">−</button>
            <span class="qty-val">${item.qty}</span>
            <button class="qty-btn" onclick="updateQty('${product.id}', 1)">+</button>
          </div>
        </div>
        <button class="drawer-close" onclick="removeFromCart('${product.id}')" style="font-size:16px;">✕</button>
      </div>
    `;
  }).join('');

  document.getElementById('cart-subtotal').textContent = `$${subtotal.toFixed(2)}`;
}

function renderWishlistDrawer() {
  const body = document.getElementById('wishlist-drawer-body');
  if (!body) return;

  if (wishlistState.length === 0) {
    body.innerHTML = `<p style="text-align:center; color:var(--text-muted); margin-top:40px;">Your wishlist is empty.</p>`;
    return;
  }

  body.innerHTML = wishlistState.map(id => {
    const product = PRODUCTS_DATA.find(p => p.id === id);
    if (!product) return '';

    return `
      <div class="drawer-item">
        <img src="${product.image}" alt="${product.name}" class="drawer-item-img">
        <div class="drawer-item-info">
          <div class="drawer-item-title">${product.name}</div>
          <div class="drawer-item-price">$${product.price}</div>
          <button onclick="addToCart('${product.id}'); toggleWishlist('${product.id}');" class="btn btn-primary btn-sm" style="margin-top:6px; padding:4px 10px; font-size:10px;">ADD TO CART</button>
        </div>
        <button class="drawer-close" onclick="toggleWishlist('${product.id}')" style="font-size:16px;">✕</button>
      </div>
    `;
  }).join('');
}

function addToCart(id) {
  const item = cartState.find(c => c.productId === id);
  if (item) {
    item.qty++;
  } else {
    cartState.push({ productId: id, qty: 1 });
  }
  saveState();
  showToast('Item added to cart.');
  openDrawer('cart-drawer');
}

function removeFromCart(id) {
  cartState = cartState.filter(c => c.productId !== id);
  saveState();
  renderCartDrawer();
}

function updateQty(id, delta) {
  const item = cartState.find(c => c.productId === id);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(id);
  } else {
    saveState();
    renderCartDrawer();
  }
}

function toggleWishlist(id) {
  const idx = wishlistState.indexOf(id);
  if (idx > -1) {
    wishlistState.splice(idx, 1);
    showToast('Removed from wishlist.');
  } else {
    wishlistState.push(id);
    showToast('Added to wishlist.');
  }
  saveState();
  if (document.getElementById('wishlist-drawer').classList.contains('open')) {
    renderWishlistDrawer();
  }
}

function openQuickView(id) {
  const product = PRODUCTS_DATA.find(p => p.id === id);
  if (!product) return;

  const modal = document.getElementById('quick-view-modal');
  if (!modal) return;

  modal.querySelector('#qv-img').src = product.image;
  modal.querySelector('#qv-title').textContent = product.name;
  modal.querySelector('#qv-price').textContent = `$${product.price}`;
  modal.querySelector('#qv-desc').textContent = product.desc;
  
  const addBtn = modal.querySelector('#qv-add-btn');
  addBtn.onclick = () => {
    addToCart(product.id);
    closeAllDrawers();
  };

  openDrawer('quick-view-modal');
}

function handleSearch(query) {
  const results = document.getElementById('search-results');
  const quickLinks = document.getElementById('search-quick-links');
  if (!results) return;

  if (!query) {
    results.innerHTML = '';
    if (quickLinks) quickLinks.style.display = 'grid';
    return;
  }

  if (quickLinks) quickLinks.style.display = 'none';

  const matches = PRODUCTS_DATA.filter(p => p.name.toLowerCase().includes(query.toLowerCase()) || p.category.toLowerCase().includes(query.toLowerCase()));
  if (matches.length === 0) {
    results.innerHTML = `<p style="color: var(--text-white-muted); text-align: center; padding: 20px;">No matches found for "${query}"</p>`;
    return;
  }

  results.innerHTML = matches.slice(0, 5).map(p => `
    <div style="display:flex; align-items:center; justify-content:space-between; padding:12px; border-bottom:1px solid rgba(255,255,255,0.05); cursor:pointer;" onclick="window.location.href='product-details.html?id=${p.id}'">
      <div style="display:flex; align-items:center; gap:12px;">
        <img src="${p.image}" style="width:40px; height:40px; object-fit:contain; background:rgba(255,255,255,0.03); padding:4px; border-radius:4px;">
        <span style="color:#FFF; font-size:14px; font-weight:600;">${p.name}</span>
      </div>
      <span style="color:var(--color-primary); font-weight:800;">$${p.price}</span>
    </div>
  `).join('');
}

function renderProductCard(p) {
  const isWish = wishlistState.includes(p.id) ? 'active' : '';
  const badgeHTML = p.badge ? `<div class="badge-tag">${p.badge}</div>` : '';

  return `
    <div class="card-product">
      ${badgeHTML}
      <button class="card-wishlist ${isWish}" onclick="toggleWishlist('${p.id}'); this.classList.toggle('active');" title="Toggle Wishlist">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path>
        </svg>
      </button>
      
      <div class="card-product-img-wrapper" onclick="window.location.href='product-details.html?id=${p.id}'">
        <img src="${p.image}" alt="${p.name}" class="card-product-img" loading="lazy">
        <span class="quick-view-trigger" onclick="event.stopPropagation(); openQuickView('${p.id}');">QUICK VIEW</span>
      </div>

      <div>
        <a href="product-details.html?id=${p.id}" class="card-product-title">${p.name}</a>
        <div class="rating-row">
          <div class="stars">
            ${'★'.repeat(Math.round(p.rating))}${'☆'.repeat(5 - Math.round(p.rating))}
          </div>
          <span class="rating-value">${p.rating.toFixed(1)}</span>
          <span class="rating-count">(${p.reviews} Reviews)</span>
        </div>

        <div class="price-row">
          <div>
            ${p.badge === '25% OFF' && p.oldPrice ? `<span class="price-before">$${p.oldPrice.toFixed(2)}</span>` : ''}
            <span class="price">$${p.price.toFixed(2)}</span>
          </div>
          <button class="cart-add-btn" onclick="addToCart('${p.id}')" title="Add to Cart">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
  `;
}

// Back to Top Button Control
document.addEventListener('scroll', () => {
  const btn = document.getElementById('back-to-top');
  if (btn) {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('back-to-top');
  if (btn) {
    btn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  updateBadges();
});
