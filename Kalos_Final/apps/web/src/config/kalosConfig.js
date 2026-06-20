export const BRAND_EMAIL = 'https://wa.me/6285947467736';

export const PRODUCTS = [
  {
    id: 'kemeja-boxy-denim-stripe',
    name: 'Kalos Boxy Denim Stripe',
    category: 'Shirt',
    price: 299000,
    image: 'https://horizons-cdn.hostinger.com/db098532-979e-4a81-9607-8b632dd9abb1/4c97438b56b760eea113df7080093f49.jpg',
    tokopediaLink: 'https://tokopedia.link/kemeja-linen-putih-kalos'
  },
  {
    id: 'Top-oxford-biru',
    name: 'Downtown Denim Fitted Top',
    category: 'Top',
    price: 279000,
    image: 'https://horizons-cdn.hostinger.com/db098532-979e-4a81-9607-8b632dd9abb1/f5facc69d5f40b5dc06016b44dca112e.jpg',
    tokopediaLink: 'https://tokopedia.link/kemeja-oxford-biru-kalos'
  },
];

export const CATEGORIES = ['All', 'Shirt', 'Top', 'Trousers'];

export const formatPrice = (price) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(price);
};