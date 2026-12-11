document.addEventListener('DOMContentLoaded', () => {
  const orderDialog = document.getElementById('order-dialog');
  const orderButtons = document.querySelectorAll('[data-product]');
  const closeDialogButton = document.getElementById('close-order-dialog');
  const selectedProductInput = document.getElementById('selected-product');
  const orderForm = document.getElementById('order-form');
  const successMessage = document.getElementById('success-message');

  // Открытие модалки
  if (orderDialog && orderButtons.length > 0) {
    orderButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const productName = button.dataset.product;
        if (selectedProductInput) selectedProductInput.value = productName;
        orderDialog.showModal();
      });
    });
  }

  // Закрытие модалки
  if (closeDialogButton) {
    closeDialogButton.addEventListener('click', () => {
      orderDialog.close();
    });
  }

  // Отправка формы
  if (orderForm) {
    orderForm.addEventListener('submit', (event) => {
      event.preventDefault();
      
      if (!orderForm.checkValidity()) {
        orderForm.reportValidity();
        return;
      }

      if (successMessage) successMessage.hidden = false;
      orderForm.reset();
      orderDialog.close();
    });
  }
});

// ==========================================
// ПРАКТИКА 15 НАЧАЛО
// ==========================================

function formatPrice(price) {
  return price.toLocaleString('ru-RU') + ' ₽';
}

function calculateDiscount(price, discountPercent) {
  const discountValue = price * discountPercent / 100;
  return price - discountValue;
}

function getAvailabilityStatus(isAvailable) {
  if (isAvailable) {
    return 'В наличии';
  } else {
    return 'Нет в наличии';
  }
}

function createShortDescription(product) {
  return `${product.title} — рейтинг ${product.rating}. Статус: ${getAvailabilityStatus(product.isAvailable)}.`;
}

// ==========================================
// ВЫПОЛНЕНИЕ РАСЧЕТОВ ДЛЯ ВСЕХ ТОВАРОВ (ЦИКЛ)
// ==========================================

console.log('--- СПИСОК ВСЕХ ТОВАРОВ ---');

products.forEach((product) => {
  const finalPrice = calculateDiscount(product.price, product.discountPercent);
  
  console.log(createShortDescription(product));
  console.log(`Цена: ${formatPrice(product.price)} | Со скидкой: ${formatPrice(finalPrice)}`);
  console.log('-------------------');
});


// ==========================================
// БЕЗОПАСНЫЙ ВЫВОД НА СТРАНИЦУ
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  const messageElement = document.querySelector('.js-message');
  
  if (messageElement) {
    const firstProduct = products[0]; 
    const finalPrice = calculateDiscount(firstProduct.price, firstProduct.discountPercent);
    
    messageElement.textContent = `JavaScript подключен. В каталоге ${products.length} товаров. Главный хит: ${firstProduct.title} за ${formatPrice(finalPrice)}!`;
  }
});

// ==========================================
// ПРАКТИКА 16
// ==========================================

function searchProducts(items, query) {
  const normalizedQuery = query.trim().toLowerCase();
  if (normalizedQuery === "") {
    return items;
  }
  return items.filter((product) => {
    return product.title.toLowerCase().includes(normalizedQuery);
  });
}

function filterProductsByCategory(items, category) {
  if (category === 'all') {
    return items;
  }
  return items.filter((product) => {
    return product.category === category;
  });
}

function filterAvailableProducts(items) {
  return items.filter((product) => product.isAvailable);
}

function sortProductsByPrice(items, direction = 'asc') {
  const productsCopy = [...items]; // копия, чтобы массив не менять
  if (direction === 'desc') {
    return productsCopy.sort((a, b) => b.price - a.price);
  }
  return productsCopy.sort((a, b) => a.price - b.price);
}

function sortProductsByTitle(items) {
  const productsCopy = [...items];
  return productsCopy.sort((a, b) => a.title.localeCompare(b.title));
}

function countAvailableProducts(items) {
  return items.filter((product) => product.isAvailable).length;
}

function calculateAveragePrice(items) {
  if (items.length === 0) return 0;
  const total = items.reduce((sum, product) => sum + product.price, 0);
  return total / items.length;
}

function calculateTotalPrice(items) {
  return items.reduce((sum, product) => sum + product.price, 0);
}

// ==========================================
// тестики для функций :)
// ==========================================

console.log('\n--- ТЕСТИРОВАНИЕ ФУНКЦИЙ  ---');

console.log('1. Поиск по слову "Marshall":', searchProducts(products, "Marshall"));
console.log('2. Товары категории "vinyl":', filterProductsByCategory(products, "vinyl"));
console.log('3. Товары в наличии:', filterAvailableProducts(products));
console.log('4. Сортировка по цене (возрастание):', sortProductsByPrice(products, 'asc'));
console.log('5. Сортировка по названию (А-Я):', sortProductsByTitle(products));

console.log('6. Количество товаров в наличии:', countAvailableProducts(products));
console.log('7. Средняя цена товара:', calculateAveragePrice(products).toFixed(2), 'руб.');
console.log('8. Общая стоимость всех товаров:', calculateTotalPrice(products), 'руб.');