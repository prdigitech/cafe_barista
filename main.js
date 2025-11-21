document.addEventListener('DOMContentLoaded', () => {
  const items = {
    black: { name: 'Black Coffee', price: '$2.50', img: 'Images/Black Coffee.jpg' },
    espresso: { name: 'Espresso Shots', price: '$3.00', img: 'Images/Espresso Shots.jpg' },
    iced: { name: 'Iced Coffee', price: '$3.50', img: 'Images/Iced Coffee.jpg' },
    latte: { name: 'Latte', price: '$4.00', img: 'Images/Latte.jpg' }
  };

  const menuButtons = Array.from(document.querySelectorAll('.menu-item'));
  const previewImg = document.getElementById('preview-img');
  const previewName = document.getElementById('preview-name');
  const previewPrice = document.getElementById('preview-price');
  const orderBtn = document.getElementById('order-btn');

  function selectItem(key) {
    const data = items[key];
    if (!data) return;
    // update selected button
    menuButtons.forEach(b => b.classList.toggle('selected', b.dataset.key === key));
    // update preview
    previewImg.src = data.img;
    previewImg.alt = data.name;
    previewName.textContent = data.name;
    previewPrice.textContent = data.price;
    orderBtn.dataset.key = key;
  }

  // attach click handlers
  menuButtons.forEach(btn => {
    btn.addEventListener('click', () => selectItem(btn.dataset.key));
  });

  // default select
  selectItem('black');

  orderBtn.addEventListener('click', () => {
    const key = orderBtn.dataset.key || 'black';
    const item = items[key];
    if (!item) return;
    alert('Your order is being prepared, please wait.');
  });

  // Burger menu toggle for mobile
  const burger = document.getElementById('burger-btn');
  const nav = document.querySelector('.nav');
  if (burger && nav) {
    burger.addEventListener('click', () => {
      nav.classList.toggle('open');
      // Keep burger accessible state
      const open = nav.classList.contains('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    // close nav when a link is clicked
    Array.from(nav.querySelectorAll('a')).forEach(a => {
      a.addEventListener('click', () => nav.classList.remove('open'));
    });
  }
});
