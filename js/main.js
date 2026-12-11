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
  return `${product.title} — рейтинг ${product.rating} ★. Статус: ${getAvailabilityStatus(product.isAvailable)}.`;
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