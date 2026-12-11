
const shopName = 'SOUNDHUB';
const deliveryPrice = 500; 

const products = [
// плееры ---------------------------
  {
    id: 1,
    title: 'Кассетный плеер Aiwa',
    category: 'players',
    price: 7500,
    discountPercent: 10, 
    rating: 4.8,
    isAvailable: true,
    image: 'images/aiwa.jpg',
    link: 'aiwa.html'
  },
  {
    id: 3,
    title: 'Apple iPod 3rd Gen',
    category: 'players',
    price: 15990,
    discountPercent: 10, 
    rating: 4.7,
    isAvailable: true,
    image: 'images/3rd_Gen_Ipod.jpg',
    link: 'ipod3.html'
  },

// наушники ---------------------
  {
    id: 2,
    title: 'Sony WH-1000XM4',
    category: 'headphones',
    price: 29990,
    discountPercent: 10, 
    rating: 4.9,
    isAvailable: true,
    image: 'images/SONY.jpg',
    link: 'product-sony.html'
  },
  {
    id: 4,
    title: 'Marshall Major IV',
    category: 'headphones',
    price: 19990,
    discountPercent: 10, 
    rating: 4.0,
    isAvailable: true,
    image: 'images/marshal.jpg',
    link: 'marshal.html'
  },

// винил -----------------------
  {
    id: 5,
    title: 'виниловая пластинка The Neighbourhood — Wiped Out!',
    category: 'vinyl',
    price: 5100,
    discountPercent: 10, 
    rating: 5.0,
    isAvailable: true,
    image: 'images/vinil_Neighbourhood.jpg',
    link: 'vinyl-neighbourhood.html'
  },
  {
    id: 6,
    title: 'виниловая пластинка Lana Del Rey - Born To Die',
    category: 'vinyl',
    price: 4900,
    discountPercent: 10, 
    rating: 4.6,
    isAvailable: true,
    image: 'images/vinil_Lana.jpg',
    link: 'vinyl-lana.html'
  },
  {
    id: 7,
    title: 'виниловая пластинка Billie Eilish — Happier Than Ever',
    category: 'vinyl',
    price: 4600,
    discountPercent: 10, 
    rating: 4.6,
    isAvailable: true,
    image: 'images/vinil_Billie.jpg',
    link: 'vinyl-billie.html'
  },
  {
    id: 8,
    title: 'виниловая пластинка Arctic Monkeys - AM',
    category: 'vinyl',
    price: 4800,
    discountPercent: 10, 
    rating: 4.6,
    isAvailable: true,
    image: 'images/vinil_arctic.jpg',
    link: 'vinyl-am.html'
  },

// каталог--------------------------------
  {
    id: 9,
    title: 'Ноутбук MacBook Air',
    category: 'catalog',
    price: 99990,
    discountPercent: 10, 
    rating: 4.6,
    isAvailable: true,
    image: 'images/MacBookAir.jpg',
    link: 'product-macbook.html'
  },
  {
    id: 10,
    title: 'Фотоаппарат Fujifilm X-M5',
    category: 'catalog',
    price: 89990,
    discountPercent: 10, 
    rating: 4.3,
    isAvailable: true,
    image: 'images/Fujifilm_xm5.jpg',
    link: 'product-fujifilm.html'
  },
  {
    id: 11,
    title: 'Колонка JBL Flip 5',
    category: 'catalog',
    price: 9990,
    discountPercent: 10, 
    rating: 4.4,
    isAvailable: true,
    image: 'images/flip5.jpg',
    link: 'product-flip5.html'
  }
];

console.log('Файл data.js загружен. Всего товаров:', products.length);