
const orderForm = document.querySelector('.order-form');
const orderDialog = document.querySelector('.order-dialog');

if (orderForm) {
  const errorBlock = document.createElement('p');
  errorBlock.style.color = 'var(--color-danger, #B00020)';
  errorBlock.style.marginTop = 'var(--space-md)';
  errorBlock.setAttribute('aria-live', 'polite');
  orderForm.append(errorBlock);

  orderForm.addEventListener('submit', (event) => {
    event.preventDefault(); 
    
    errorBlock.textContent = '';

    const nameInput = orderForm.querySelector('[name="name"]');
    const emailInput = orderForm.querySelector('[name="email"]');
    
    const nameValue = nameInput.value.trim();
    const emailValue = emailInput.value.trim();

    let isValid = true;
    let errorMessage = '';


    if (nameValue === '') {
      isValid = false;
      errorMessage += 'Поле "Имя" не может быть пустым. ';
    }

    if (!emailValue.includes('@') || emailValue.length < 5) {
      isValid = false;
      errorMessage += 'Введите корректный E-mail. ';
    }

    if (!isValid) {
      errorBlock.textContent = errorMessage;
    } else {
      console.log('Форма успешно прошла валидацию!', { name: nameValue, email: emailValue });
      
      if (orderDialog) {
        orderDialog.close();
      }
      
      orderForm.reset();
    }
  });
}