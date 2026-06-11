require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

const SAMPLE_PRODUCTS = [
  { name: 'Handmade Ceramic Mug', description: 'Artisan ceramic mug, dishwasher safe.', price: 35, stock: 20, category: 'Ceramics', image: '' },
  { name: 'Lavender Soy Candle', description: 'Hand-poured soy candle with lavender fragrance, 40h burn time.', price: 28, stock: 15, category: 'Candles', image: '' },
  { name: 'Macramé Wall Hanging', description: 'Hand-knotted macramé, 60cm wide.', price: 75, stock: 8, category: 'Decor', image: '' },
  { name: 'Organic Honey Jar 500g', description: 'Pure wildflower honey from local beekeepers.', price: 22, stock: 30, category: 'Food', image: '' },
  { name: 'Leather Journal', description: 'Hand-stitched genuine leather cover, 200 pages.', price: 55, stock: 12, category: 'Stationery', image: '' },
  { name: 'Pressed Flower Bookmark', description: 'Real pressed flowers in resin, set of 3.', price: 18, stock: 0, category: 'Stationery', image: '' },
  { name: 'Woven Basket (Small)', description: 'Handwoven seagrass basket, 25cm diameter.', price: 42, stock: 10, category: 'Decor', image: '' },
  { name: 'Herbal Tea Blend', description: 'Caffeine-free blend of chamomile, mint & rose petals.', price: 16, stock: 25, category: 'Food', image: '' },
  {
    name: 'Custom Name Necklace',
    description: 'Sterling silver necklace with personalized name charm.',
    price: 95, stock: 5, category: 'Jewelry',
    image: '', isPersonalized: true, personalizationFields: ['Name', 'Font Style'],
  },
  {
    name: 'Personalized Cutting Board',
    description: 'Engraved wooden cutting board, perfect gift.',
    price: 80, stock: 8, category: 'Kitchen',
    image: '', isPersonalized: true, personalizationFields: ['Name', 'Message'],
  },
  {
    name: 'Custom Embroidered Tote Bag',
    description: 'Cotton tote bag with custom embroidery.',
    price: 45, stock: 12, category: 'Accessories',
    image: '', isPersonalized: true, personalizationFields: ['Text', 'Color'],
  },
];

async function seed() {
  try {
    const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ecommerce';
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');
    await Product.deleteMany({});
    console.log('Cleared existing products');
    await Product.insertMany(SAMPLE_PRODUCTS);
    console.log(`✅ Seeded ${SAMPLE_PRODUCTS.length} products`);
  } catch (err) {
    console.error('Seed error:', err);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

seed();
