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
  if (!productsContainer) return; // Если контейнера нет, выходим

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

  if (catalogMessage) {
    catalogMessage.textContent = `Найдено товаров: ${result.length}`;
  }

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

    const media = document.createElement('div');
    media.classList.add('product-card__media');
    const img = document.createElement('img');
    img.classList.add('product-card__image');
    img.src = product.image || 'images/placeholder.jpg';
    img.alt = product.title;
    media.append(img);

    const title = document.createElement('h3');
    title.classList.add('product-card__title');
    title.textContent = product.title;

    const price = document.createElement('p');
    price.classList.add('product-card__price');
    const finalPrice = calculateDiscount(product.price, product.discountPercent);
    price.textContent = formatPrice(finalPrice);

    const actions = document.createElement('div');
    actions.style.display = 'flex';
    actions.style.gap = '8px';
    actions.style.marginTop = 'auto'; // Прижимаем к низу карточки

    const link = document.createElement('a');
    link.classList.add('button', 'button--secondary'); // secondary, чтобы не спорила с корзиной
    link.href = product.link || '#';
    link.textContent = 'Подробнее';
    link.style.flex = '1';

    const cartBtn = document.createElement('button');
    cartBtn.classList.add('button', 'button--primary');
    cartBtn.textContent = 'В корзину';
    cartBtn.style.flex = '1';
    
    cartBtn.addEventListener('click', () => {
      let cart = JSON.parse(localStorage.getItem('cart')) || [];
      
      const existingItem = cart.find(item => item.id === product.id);
      
      if (existingItem) {
        alert('Этот товар уже в корзине!');
      } else {
        cart.push(product);
        localStorage.setItem('cart', JSON.stringify(cart));
        alert(`Товар "${product.title}" добавлен в корзину!`);
      }
    });

    actions.append(link, cartBtn);

    card.append(media, title, price, actions);
    productsContainer.append(card);
  });
}

if (productsContainer) {
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      catalogState.query = e.target.value;
      renderCatalog();
    });
  }

  if (categorySelect) {
    categorySelect.value = catalogState.category;
    categorySelect.addEventListener('change', (e) => {
      catalogState.category = e.target.value;
      renderCatalog();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      catalogState.sort = e.target.value;
      renderCatalog();
    });
  }

  renderCatalog();
}