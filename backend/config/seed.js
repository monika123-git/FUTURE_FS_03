/**
 * Seed script — populates MongoDB with sample menu data
 * Run: node config/seed.js
 */
const mongoose = require('mongoose');
const dotenv   = require('dotenv');
const Menu     = require('../models/Menu');
const Review   = require('../models/Review');


dotenv.config(); // ✅ fix

const menuItems = [
  // ── Coffee ────────────────────────────────────────────────
  { name: 'Signature Espresso', description: 'Rich, bold double shot with a velvety crema', price: 120, category: 'Coffee', isFeatured: true, tags: ['bestseller', 'hot'], image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400' },
  { name: 'Araku Valley Cold Brew', description: 'Slow-steeped 18hr with notes of cocoa & citrus', price: 180, category: 'Coffee', isFeatured: true, tags: ['cold', 'premium'], image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400' },
  { name: 'Flat White', description: 'Smooth microfoam over ristretto — Aussie style', price: 160, category: 'Coffee', tags: ['hot', 'milk'], image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400' },
  { name: 'Caramel Macchiato', description: 'Vanilla-infused milk topped with espresso & caramel drizzle', price: 195, category: 'Coffee', isFeatured: true, tags: ['sweet', 'hot'], image: 'https://images.unsplash.com/photo-1485808191679-5f86510bd9d4?w=400' },
  { name: 'Vietnamese Iced Coffee', description: 'Condensed milk, strong drip coffee over crushed ice', price: 150, category: 'Coffee', tags: ['cold', 'sweet'], image: 'https://images.unsplash.com/photo-1559496417-e7f25cb247cd?w=400' },

  // ── Beverages ─────────────────────────────────────────────
  { name: 'Mango Passion Cooler', description: 'Fresh Alphonso mango, passion fruit, mint & soda', price: 140, category: 'Beverages', isFeatured: true, tags: ['cold', 'seasonal'], image: 'https://images.unsplash.com/photo-1497534446932-c925b458314e?w=400' },
  { name: 'Masala Chai Latte', description: 'Spiced Indian chai with steamed oat milk', price: 110, category: 'Beverages', tags: ['hot', 'spiced'], image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400' },
  { name: 'Watermelon Mint Slush', description: 'Chilled watermelon blended with fresh mint & lime', price: 130, category: 'Beverages', tags: ['cold', 'refreshing'], image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400' },
  { name: 'Blue Pea Lemonade', description: 'Color-changing butterfly pea flower lemonade', price: 160, category: 'Beverages', tags: ['cold', 'instagram'], image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400' },

  // ── Food ──────────────────────────────────────────────────
  { name: 'Avocado Toast', description: 'Sourdough, smashed avocado, cherry tomatoes, microgreens & chilli flakes', price: 250, category: 'Food', isFeatured: true, tags: ['vegetarian', 'breakfast'], image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c820?w=400' },
  { name: 'Grilled Chicken Wrap', description: 'Herb-marinated chicken, roasted peppers, garlic aioli in a toasted tortilla', price: 320, category: 'Food', tags: ['non-veg', 'lunch'], image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400' },
  { name: 'Mushroom Bruschetta', description: 'Garlic rubbed ciabatta with sautéed wild mushrooms & truffle oil', price: 220, category: 'Food', tags: ['vegetarian', 'snack'], image: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=400' },
  { name: 'Egg Benedict', description: 'Poached eggs, Canadian bacon, hollandaise on toasted English muffin', price: 290, category: 'Food', tags: ['breakfast', 'popular'], image: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=400' },

  // ── Desserts ──────────────────────────────────────────────
  { name: 'Belgian Waffle', description: 'Crisp waffle with Nutella, fresh berries & vanilla ice cream', price: 210, category: 'Desserts', isFeatured: true, tags: ['sweet', 'popular'], image: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=400' },
  { name: 'Tiramisu', description: 'Classic Italian dessert with espresso-soaked ladyfingers & mascarpone', price: 240, category: 'Desserts', tags: ['italian', 'premium'], image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400' },
];

const reviews = [
  { name: 'Priya Sharma', email: 'priya@example.com', rating: 5, comment: 'Best coffee in Vizag! The Araku Cold Brew is absolutely divine. Cozy atmosphere and friendly staff.', isApproved: true },
  { name: 'Rahul Varma', email: 'rahul@example.com', rating: 5, comment: 'Came here for a work meeting and ended up staying 3 hours! Amazing ambiance and the Caramel Macchiato is perfection.', isApproved: true },
  { name: 'Ananya Reddy', email: 'ananya@example.com', rating: 4, comment: 'Love the Belgian Waffles! Great place to chill with friends. Service could be a tad faster on weekends.', isApproved: true },
  { name: 'Kiran Kumar', email: 'kiran@example.com', rating: 5, comment: 'Finally a café that takes coffee seriously in Visakhapatnam. The Signature Espresso rivals anything I had in Bangalore!', isApproved: true },
];

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/brew-n-bistro');
  console.log('Connected to MongoDB');

  await Menu.deleteMany({});
  await Review.deleteMany({});

  await Menu.insertMany(menuItems);
  await Review.insertMany(reviews);

  console.log(`✅ Seeded ${menuItems.length} menu items and ${reviews.length} reviews`);
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
