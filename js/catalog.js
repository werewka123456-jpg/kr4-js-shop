const productsContainer = document.querySelector('[data-products-container]');
const searchInput = document.querySelector('[data-search-input]');
const categorySelect = document.querySelector('[data-category-select]');
const sortSelect = document.querySelector('[data-sort-select]');
const catalogMessage = document.querySelector('[data-catalog-message]');

const currentPage = document.body.dataset.page || 'all';

const catalogState = {
  query: '',
  category: currentPage === 'catalog' ? 'all' : currentPage,
  sort: 'default'
};

function renderCatalog() {
  if (!productsContainer) return;

  let result = searchProducts(products, catalogState.query);
  result = filterProductsByCategory(result, catalogState.category);

  if (catalogState.sort === 'price-asc') {
    result = sortProductsByPrice(result, 'asc');
  } else if (catalogState.sort === 'price-desc') {
    result = sortProductsByPrice(result, 'desc');
  } else if (catalogState.sort === 'title-asc') {
    result = sortProductsByTitle(result);
  }

  productsContainer.textContent = '';

  catalogMessage.textContent = `Найдено товаров: ${result.length}`;

  if (result.length === 0) {
    const emptyMsg = document.createElement('p');
    emptyMsg.textContent = 'Товары не найдены. Попробуйте изменить запрос.';
    emptyMsg.style.color = 'var(--color-muted)';
    productsContainer.append(emptyMsg);
    return;
  }

  result.forEach(product => {
    const card = document.createElement('article');
    card.classList.add('product-card');

    const title = document.createElement('h3');
    title.classList.add('product-card__title');
    title.textContent = product.title;

    const price = document.createElement('p');
    price.classList.add('product-card__price');
    const finalPrice = calculateDiscount(product.price, product.discountPercent);
    price.textContent = formatPrice(finalPrice);

    const button = document.createElement('button');
    button.classList.add('button', 'button--primary', 'product-card__button');
    button.type = 'button';
    button.textContent = 'В корзину';
    
    button.dataset.action = 'add-to-cart';
    button.dataset.productId = product.id;

    card.append(title, price, button);
    productsContainer.append(card);
  });
}

if (productsContainer) {
  searchInput.addEventListener('input', (e) => {
    catalogState.query = e.target.value;
    renderCatalog();
  });

  categorySelect.addEventListener('change', (e) => {
    catalogState.category = e.target.value;
    renderCatalog();
  });

  sortSelect.addEventListener('change', (e) => {
    catalogState.sort = e.target.value;
    renderCatalog();
  });

  productsContainer.addEventListener('click', (event) => {
    const button = event.target.closest('[data-action="add-to-cart"]');
    if (!button) return;

    const productId = Number(button.dataset.productId);
    console.log(`Кнопка нажата! ID товара: ${productId}`);
    
  });

if (categorySelect) {
    categorySelect.value = catalogState.category;
  }

  renderCatalog();
}