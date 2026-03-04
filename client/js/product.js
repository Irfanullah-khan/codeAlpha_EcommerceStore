document.addEventListener('DOMContentLoaded', () => {
  const productDetails = document.getElementById('product-details');
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get('id');

  const loadProduct = async () => {
    try {
      if (!productId) throw new Error('Product ID not found');
      const product = await fetchAPI(`/products/${productId}`);
      displayProduct(product);
    } catch (error) {
      productDetails.innerHTML = `<div style="color: red;">Error: ${error.message}</div>`;
    }
  };

  const displayProduct = (product) => {
    productDetails.innerHTML = `
      <div style="flex: 1; min-width: 300px;">
        <img src="${product.image || 'https://via.placeholder.com/600x400?text=No+Image'}" alt="${product.name}" style="width: 100%; border-radius: 12px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);">
      </div>
      <div style="flex: 1; min-width: 300px; display: flex; flex-direction: column; justify-content: center;">
        <h2 style="font-size: 2.5rem; margin-bottom: 1rem;">${product.name}</h2>
        <div style="font-size: 2rem; color: var(--primary-color); font-weight: 700; margin-bottom: 1.5rem;">${formatPrice(product.price)}</div>
        <p style="font-size: 1.1rem; color: var(--text-muted); margin-bottom: 2rem; line-height: 1.8;">${product.description}</p>
        
        <div style="background: var(--card-bg); padding: 1.5rem; border-radius: 8px; border: 1px solid var(--border-color); margin-bottom: 2rem;">
          <div style="display: flex; justify-content: space-between; margin-bottom: 1rem;">
            <strong>Status:</strong>
            <span>${product.stock > 0 ? 'In Stock' : 'Out of Stock'}</span>
          </div>
          ${product.stock > 0 ? `
            <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1.5rem;">
              <strong>Qty:</strong>
              <select id="qty-select" style="padding: 0.5rem; border-radius: 4px; border: 1px solid var(--border-color); font-family: inherit;">
                ${[...Array(product.stock).keys()].map(x => `<option value="${x + 1}">${x + 1}</option>`).join('')}
              </select>
            </div>
            <button id="add-to-cart-btn" class="btn">Add to Cart</button>
          ` : '<button class="btn" disabled style="background: var(--text-muted); cursor: not-allowed;">Out of Stock</button>'}
        </div>
      </div>
    `;

    const addToCartBtn = document.getElementById('add-to-cart-btn');
    if (addToCartBtn) {
      addToCartBtn.addEventListener('click', () => {
        const qty = parseInt(document.getElementById('qty-select').value);
        addToCart(product, qty);
      });
    }
  };

  const addToCart = (product, qty) => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existItem = cart.find(x => x.productId === product._id);

    if (existItem) {
      cart.map(x => x.productId === existItem.productId ? x.quantity = qty : x);
    } else {
      cart.push({
        productId: product._id,
        name: product.name,
        image: product.image,
        price: product.price,
        quantity: qty,
        stock: product.stock
      });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    window.location.href = 'cart.html';
  };

  if (productDetails) {
    loadProduct();
  }
});
