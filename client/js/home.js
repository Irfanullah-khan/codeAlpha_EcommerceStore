document.addEventListener('DOMContentLoaded', () => {
  const productList = document.getElementById('product-list');

  const loadProducts = async () => {
    try {
      const products = await fetchAPI('/products');
      displayProducts(products);
    } catch (error) {
      productList.innerHTML = `<div style="color: red;">Error loading products: ${error.message}</div>`;
    }
  };

  const displayProducts = (products) => {
    if (products.length === 0) {
      productList.innerHTML = `<div>No products found.</div>`;
      return;
    }

    productList.innerHTML = products.map(product => `
      <div class="card">
        <img src="${product.image || 'https://via.placeholder.com/300x200?text=No+Image'}" alt="${product.name}" class="card-img">
        <div class="card-body">
          <h3 class="card-title">${product.name}</h3>
          <div class="card-price">${formatPrice(product.price)}</div>
          <a href="product.html?id=${product._id}" class="btn">View Details</a>
        </div>
      </div>
    `).join('');
  };

  if (productList) {
    loadProducts();
  }
});
