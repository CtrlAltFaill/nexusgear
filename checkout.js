/* ==========================================================================
   NEXUS GEAR — CHECKOUT ENGINE & REAL-TIME VALIDATION
   ========================================================================== */

let checkoutShippingCost = 0;
let checkoutDiscount = 0.20; // 20% discount from applied code

function updateCheckoutSummary() {
  const subtotal = 229.98;
  const discountAmount = subtotal * checkoutDiscount;
  const tax = (subtotal - discountAmount) * 0.08;
  const total = (subtotal - discountAmount) + checkoutShippingCost + tax;

  const subtotalEl = document.getElementById('chk-subtotal');
  const discountEl = document.getElementById('chk-discount');
  const shippingEl = document.getElementById('chk-shipping');
  const taxEl = document.getElementById('chk-tax');
  const totalEl = document.getElementById('chk-total');

  if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  if (discountEl) discountEl.textContent = `-$${discountAmount.toFixed(2)}`;
  if (shippingEl) shippingEl.textContent = checkoutShippingCost === 0 ? 'FREE' : `$${checkoutShippingCost.toFixed(2)}`;
  if (taxEl) taxEl.textContent = `$${tax.toFixed(2)}`;
  if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
}

function selectShippingOption(radio, cost) {
  checkoutShippingCost = cost;
  updateCheckoutSummary();
}

function selectPaymentMethod(method) {
  document.querySelectorAll('.payment-card-option').forEach(c => c.classList.remove('active'));
  const card = document.getElementById(`pay-card-${method}`);
  if (card) card.classList.add('active');

  const ccDetails = document.getElementById('credit-card-details');
  if (ccDetails) {
    ccDetails.style.display = method === 'card' ? 'block' : 'none';
  }
}

function toggleDifferentShipping(cb) {
  const form = document.getElementById('different-shipping-form');
  if (form) {
    form.style.display = cb.checked ? 'grid' : 'none';
  }
}

function handlePlaceOrder(e) {
  e.preventDefault();

  const form = document.getElementById('checkout-form');
  let isValid = true;

  // Validate required inputs
  const inputs = form.querySelectorAll('input[required], select[required]');
  inputs.forEach(input => {
    if (!input.value.trim()) {
      isValid = false;
      input.style.borderColor = 'var(--color-primary)';
    } else {
      input.style.borderColor = 'var(--border-light)';
    }
  });

  if (!isValid) {
    showToast('Please fill in all required fields highlighted in red.', 'error');
    return;
  }

  // Simulate Successful Order
  const modal = document.getElementById('order-success-modal');
  const backdrop = document.getElementById('overlay-backdrop');
  if (modal && backdrop) {
    backdrop.classList.add('open');
    modal.classList.add('open');
    document.body.classList.add('modal-open');
  }

  showToast('🎉 Order Placed Successfully! Order #NX-2026-9842');
}

document.addEventListener('DOMContentLoaded', () => {
  updateCheckoutSummary();
});
