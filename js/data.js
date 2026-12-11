
const shopName = 'SOUNDHUB';
const deliveryPrice = 500; 

const products = [{
// плееры ---------------------------
  id: 1,
  title: 'Кассетный плеер Aiwa',
  category: 'players',
  price: 7500,
  discountPercent: 10, 
  rating: 4.8,
  isAvailable: true
},
{
  id: 3,
  title: 'Apple iPod 3rd Gen',
  category: 'players',
  price: 15990,
  discountPercent: 10, 
  rating: 4.7,
  isAvailable: true
},

//науушники ---------------------

{
  id: 2,
  title: 'Sony WH-1000XM4',
  category: 'headphones',
  price: 29990,
  discountPercent: 10, 
  rating: 4.9,
  isAvailable: true
},

{
  id: 3,
  title: 'Marshall Major IV',
  category: 'headphones',
  price: 19990,
  discountPercent: 10, 
  rating: 4.0,
  isAvailable: true
},
{
  id: 4,
  title: 'Marshall Major IV',
  category: 'headphones',
  price: 19990,
  discountPercent: 10, 
  rating: 4.0,
  isAvailable: true
},

// винил -----------------------

{
  id: 5,
  title: 'виниловая пластинка The Neighbourhood — Wiped Out!',
  category: 'vinyl',
  price: 5100,
  discountPercent: 10, 
  rating: 5.0,
  isAvailable: true
},
{
  id: 6,
  title: 'виниловая пластинка Lana Del Rey - Born To Die',
  category: 'vinyl',
  price: 4900,
  discountPercent: 10, 
  rating: 4.6,
  isAvailable: true
},
{
  id: 7,
  title: 'виниловая пластинка Billie Eilish — Happier Than Ever',
  category: 'vinyl',
  price: 4600,
  discountPercent: 10, 
  rating: 4.6,
  isAvailable: true
},
{
  id: 8,
  title: 'виниловая пластинка Arctic Monkeys - AM',
  category: 'vinyl',
  price: 4800,
  discountPercent: 10, 
  rating: 4.6,
  isAvailable: true
},

// каталог--------------------------------

{
  id: 9,
  title: 'Ноутбук MacBook Air',
  category: 'catalog',
  price: 99990,
  discountPercent: 10, 
  rating: 4.6,
  isAvailable: true
},
{
  id: 10,
  title: 'Ноутбук MacBook Air',
  category: 'catalog',
  price: 99990,
  discountPercent: 10, 
  rating: 4.6,
  isAvailable: true
},
{
  id: 11,
  title: 'Фотоаппарат Fujifilm X-M5',
  category: 'catalog',
  price: 89990,
  discountPercent: 10, 
  rating: 4.3,
  isAvailable: true
},
{
  id: 12,
  title: 'Колонка JBL Flip 5',
  category: 'catalog',
  price: 9990,
  discountPercent: 10, 
  rating: 4.4,
  isAvailable: true
},
]

console.log('Файл data.js загружен. Товар:', product.title);