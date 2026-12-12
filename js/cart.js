let cartItems = JSON.parse(localStorage.getItem('cart')) || [];

function renderCart() {
  const container = document.getElementById('cart-container');
  const totalElement = document.getElementById('cart-total');
  const countElement = document.getElementById('cart-count');
  
  if (!container) return;

  container.textContent = '';
  countElement.textContent = cartItems.length;

  if (cartItems.length === 0) {
    container.textContent = 'Ваша корзина пуста.';
    totalElement.textContent = '';
    return;
  }

  cartItems.forEach(item => {
    const div = document.createElement('div');
    div.style.cssText = 'display: flex; justify-content: space-between; border-bottom: 1px solid var(--color-border); padding: 10px 0;';
    
    const title = document.createElement('span');
    title.textContent = item.title;
    
    const price = document.createElement('span');
    price.textContent = formatPrice(item.price);
    price.style.fontWeight = 'bold';

    const btn = document.createElement('button');
    btn.textContent = 'Удалить';
    btn.className = 'button button--secondary';
    btn.style.marginLeft = '10px';
    btn.onclick = () => removeFromCart(item.id);

    div.append(title, price, btn);
    container.append(div);
  });

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);
  totalElement.textContent = `Итого: ${formatPrice(total)}`;
}

function removeFromCart(id) {
  cartItems = cartItems.filter(item => item.id !== id);
  localStorage.setItem('cart', JSON.stringify(cartItems));
  renderCart();
}

document.addEventListener('DOMContentLoaded', renderCart);