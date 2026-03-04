document.addEventListener('DOMContentLoaded', () => {
  const cartItemsContainer = document.getElementById('cart-items');
  const cartSummary = document.getElementById('cart-summary');
  const cartTotalPrice = document.getElementById('cart-total-price');
  const checkoutBtn = document.getElementById('checkout-btn');
  const checkoutMsg = document.getElementById('checkout-msg');

  const renderCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (cart.length === 0) {
      cartItemsContainer.innerHTML = '<div style="background: var(--card-bg); padding: 2rem; border-radius: 12px; text-align: center;">Your cart is empty. <a href="index.html" style="color: var(--primary-color);">Go Shopping</a></div>';
      cartSummary.style.display = 'none';
      return;
    }

    cartSummary.style.display = 'block';
    
    cartItemsContainer.innerHTML = cart.map(item => `
      <div style="display: flex; align-items: center; gap: 1.5rem; background: var(--card-bg); padding: 1.5rem; border-radius: 12px; margin-bottom: 1rem; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
        <img src="${item.image || 'https://via.placeholder.com/100'}" alt="${item.name}" style="width: 100px; height: 100px; object-fit: cover; border-radius: 8px;">
        <div style="flex: 1;">
          <h3 style="margin-bottom: 0.5rem;"><a href="product.html?id=${item.productId}">${item.name}</a></h3>
          <div style="color: var(--primary-color); font-weight: 700; font-size: 1.2rem;">${formatPrice(item.price)}</div>
        </div>
        <div>
          <select onchange="updateQty('${item.productId}', this.value)" style="padding: 0.5rem; border-radius: 4px; border: 1px solid var(--border-color);">
            ${[...Array(item.stock).keys()].map(x => `<option value="${x + 1}" ${x + 1 === item.quantity ? 'selected' : ''}>${x + 1}</option>`).join('')}
          </select>
        </div>
        <button onclick="removeFromCart('${item.productId}')" class="btn btn-danger" style="width: auto; padding: 0.5rem 1rem;">Remove</button>
      </div>
    `).join('');

    const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    cartTotalPrice.textContent = formatPrice(total);
  };

  window.updateQty = (id, newQty) => {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart = cart.map(item => item.productId === id ? { ...item, quantity: parseInt(newQty) } : item);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    renderCart();
  };

  window.removeFromCart = (id) => {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart = cart.filter(item => item.productId !== id);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    renderCart();
  };

  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        window.location.href = 'login.html';
        return;
      }

      const cart = JSON.parse(localStorage.getItem('cart')) || [];
      const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

      const orderProducts = cart.map(item => ({
        productId: item.productId,
        quantity: item.quantity
      }));

      try {
        await fetchAPI('/orders', {
          method: 'POST',
          body: JSON.stringify({ products: orderProducts, totalPrice: total })
        });

        localStorage.removeItem('cart');
        updateCartCount();
        renderCart();
        checkoutMsg.textContent = 'Order placed successfully!';
        checkoutMsg.style.display = 'block';
        setTimeout(() => {
          checkoutMsg.style.display = 'none';
        }, 5000);
      } catch (error) {
        checkoutMsg.textContent = error.message;
        checkoutMsg.style.color = 'var(--danger)';
        checkoutMsg.style.display = 'block';
      }
    });
  }

  if (cartItemsContainer) {
    renderCart();
  }
});
