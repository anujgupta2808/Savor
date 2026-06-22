// Navbar scroll effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// Mobile menu
function toggleMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
}

// Menu tab filtering
function filterMenu(category, btn) {
  document.querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.menu-card').forEach(card => {
    card.style.display = (category === 'all' || card.dataset.cat === category) ? 'block' : 'none';
  });
}

// Reservation form
document.getElementById('reservationForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  showNotification('🎉 Reservation confirmed! We\'ll call to verify.');
  e.target.reset();
});

// Notification
function showNotification(msg) {
  const el = document.getElementById('notification');
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 3500);
}

// Order button
document.querySelectorAll('.menu-order').forEach(btn => {
  btn.addEventListener('click', () => showNotification('✅ Item added to your order!'));
});

// Scroll reveal (simple)
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });
document.querySelectorAll('.menu-card, .testimonial-card, .special-item, .gallery-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});
document.querySelectorAll('.menu-card.visible, .testimonial-card.visible, .special-item.visible, .gallery-item.visible').forEach(el => {
  el.style.opacity = '1';
  el.style.transform = 'translateY(0)';
});
// Use MutationObserver to apply visible styles
const styleObserver = new MutationObserver((mutations) => {
  mutations.forEach(m => {
    if (m.target.classList.contains('visible')) {
      m.target.style.opacity = '1';
      m.target.style.transform = 'translateY(0)';
    }
  });
});
document.querySelectorAll('.menu-card, .testimonial-card, .special-item, .gallery-item').forEach(el => {
  styleObserver.observe(el, { attributes: true, attributeFilter: ['class'] });
});
