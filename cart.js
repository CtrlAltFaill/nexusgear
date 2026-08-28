/* ==========================================================================
   NEXUS GEAR — SHOPPING CART PAGE INTERACTIVE ENGINE
   ========================================================================== */

let cartItems = [
  {
    id: 'p8',
    name: 'Nexus Wireless Gaming Headset',
    price: 99.99,
    qty: 1,
    image: 'images/hero_gaming_headset_1784630917493.png',
    color: 'Obsidian Black',
    size: 'Standard Fit'
  },
  {
    id: 'p2',
    name: 'Nexus Mechanical Keyboard',
    price: 129.99,
    qty: 1,
    image: 'images/cat_keyboard_1784630950344.png',
    color: 'Cyber Red',
    size: 'Full Layout'
  }
];

let appliedDiscount = 0; // percentage e.g. 0.20 for 20%

function renderCartPage() {
  const container = document.getElementById('cart-table-body');
  if (!container) return;

  if (cartItems.length === 0) {
    container.innerHTML = `
      <tr>
        <td colspan="5" style="text-align: center; padding: 48px; color: var(--text-muted);">
          <h3 style="font-size: 20px; font-weight: 700; margin-bottom: 8px;">Your Shopping Cart is Empty</h3>
          <p style="margin-bottom: 16px;">Looks like you haven't added any gaming gear to your cart yet.</p>
          <a href="shop.html" class="btn btn-primary btn-md">CONTINUE SHOPPING →</a>
        </td>
      </tr>
    `;
    updateSummary();
    return;
  }

  container.innerHTML = cartItems.map(item => `
    <tr style="border-bottom: 1px solid var(--border-light);">
      <td style="padding: 20px 0; display: flex; align-items: center; gap: 16px;">
        <img src="${item.image}" alt="${item.name}" style="width: 70px; height: 70px; object-fit: contain; background: var(--bg-subtle); border-radius: 8px; padding: 6px;">
        <div>
          <div style="font-weight: 700; font-size: 15px; color: var(--text-main); margin-bottom: 4px;">${item.name}</div>
          <div style="font-size: 12px; color: var(--text-muted);">Color: ${item.color} | Spec: ${item.size}</div>
        </div>
      </td>
      <td style="padding: 20px; font-weight: 700; font-size: 15px;">$${item.price.toFixed(2)}</td>
      <td style="padding: 20px;">
        <div class="quantity-controls" style="height: 36px;">
          <button class="qty-btn" onclick="updateCartPageQty('${item.id}', -1)">-</button>
          <span class="qty-val" style="font-size: 14px; padding: 0 12px;">${item.qty}</span>
          <button class="qty-btn" onclick="updateCartPageQty('${item.id}', 1)">+</button>
        </div>
      </td>
      <td style="padding: 20px; font-weight: 800; font-size: 16px; color: var(--text-main);">$${(item.price * item.qty).toFixed(2)}</td>
      <td style="padding: 20px; text-align: right;">
        <button onclick="removeCartPageItem('${item.id}')" class="action-btn" style="color: var(--text-muted);" title="Remove Item">✕</button>
      </td>
    </tr>
  `).join('');

  updateSummary();
}

function updateCartPageQty(productId, delta) {
  const item = cartItems.find(i => i.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cartItems = cartItems.filter(i => i.id !== productId);
  }
  renderCartPage();
}

function removeCartPageItem(productId) {
  const item = cartItems.find(i => i.id === productId);
  cartItems = cartItems.filter(i => i.id !== productId);
  if (item) showToast(`Removed "${item.name}" from cart.`);
  renderCartPage();
}

function applyCoupon() {
  const input = document.getElementById('coupon-code-input');
  if (!input) return;

  const code = input.value.trim().toUpperCase();
  if (code === 'NEXUS2026' || code === 'NEXUS20') {
    appliedDiscount = 0.20;
    showToast('🎉 Coupon "NEXUS2026" applied! 20% discount unlocked.');
  } else if (code === '') {
    showToast('Please enter a valid promo code.', 'warning');
  } else {
    showToast('Invalid promo code. Try "NEXUS2026".', 'error');
  }

  updateSummary();
}

function updateSummary() {
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const discountAmount = subtotal * appliedDiscount;
  const shipping = subtotal >= 99 || subtotal === 0 ? 0 : 9.99;
  const tax = (subtotal - discountAmount) * 0.08;
  const total = (subtotal - discountAmount) + shipping + tax;

  const subtotalEl = document.getElementById('summary-subtotal');
  const discountEl = document.getElementById('summary-discount');
  const shippingEl = document.getElementById('summary-shipping');
  const taxEl = document.getElementById('summary-tax');
  const totalEl = document.getElementById('summary-total');
  const progressBar = document.getElementById('shipping-progress-bar');
  const progressText = document.getElementById('shipping-progress-text');

  if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  if (discountEl) discountEl.textContent = `-$${discountAmount.toFixed(2)}`;
  if (shippingEl) shippingEl.textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
  if (taxEl) taxEl.textContent = `$${tax.toFixed(2)}`;
  if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;

  // Free shipping progress bar (Threshold $99)
  if (progressBar && progressText) {
    const threshold = 99;
    const percent = Math.min(100, (subtotal / threshold) * 100);
    progressBar.style.width = `${percent}%`;

    if (subtotal >= threshold) {
      progressText.innerHTML = `🎉 You've unlocked <strong>FREE EXPRESS SHIPPING</strong>!`;
    } else {
      const remaining = threshold - subtotal;
      progressText.innerHTML = `Add <strong>$${remaining.toFixed(2)}</strong> more to get FREE EXPRESS SHIPPING!`;
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderCartPage();
});
