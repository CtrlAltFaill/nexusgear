/* ==========================================================================
   NEXUS GEAR — CONTACT PAGE & FAQ ACCORDION ENGINE
   ========================================================================== */

function toggleFaq(itemEl) {
  const answer = itemEl.querySelector('.faq-answer');
  const icon = itemEl.querySelector('.faq-icon');
  const isOpen = answer.style.display === 'block';

  document.querySelectorAll('.faq-answer').forEach(a => a.style.display = 'none');
  document.querySelectorAll('.faq-icon').forEach(i => i.textContent = '+');

  if (!isOpen) {
    answer.style.display = 'block';
    if (icon) icon.textContent = '−';
  }
}

function handleContactSubmit(e) {
  e.preventDefault();
  const form = e.target;
  
  showToast('📩 Message sent successfully! Our support team will respond within 2 hours.');
  form.reset();
}
