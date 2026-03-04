// Global utilities
const updateCartCount = () => {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const count = cart.reduce((acc, item) => acc + item.quantity, 0);
  const countEl = document.getElementById('cart-count');
  if (countEl) countEl.textContent = count;
};

const checkAuth = () => {
  const token = localStorage.getItem('token');
  const loginLink = document.getElementById('nav-login');
  const logoutLink = document.getElementById('nav-logout');

  if (token && loginLink && logoutLink) {
    loginLink.style.display = 'none';
    logoutLink.style.display = 'inline-block';
    
    logoutLink.addEventListener('click', (e) => {
      e.preventDefault();
      localStorage.removeItem('token');
      localStorage.removeItem('userInfo');
      window.location.href = 'login.html';
    });
  }
};

const formatPrice = (price) => {
  return `$${parseFloat(price).toFixed(2)}`;
};

document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  checkAuth();
});
