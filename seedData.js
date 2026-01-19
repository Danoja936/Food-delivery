require('dotenv').config();
const mongoose = require('mongoose');
const Food = require('./models/FoodItem');

const foodItems = [
  {
    name: 'Chicken Noodles',
    type: 'Noodles',
    description: 'Delicious stir-fried chicken noodles with fresh vegetables',
    amount: 5.99,
    imageUrl: 'https://dummyimage.com/150x150/ff8c00/ffffff&text=Chicken+Noodles',
  },
  {
    name: 'Burger',
    type: 'Burger',
    description: 'Juicy beef burger with lettuce, tomato, and cheese',
    amount: 7.99,
    imageUrl: 'https://dummyimage.com/150x150/228b22/ffffff&text=Burger',
  },
  {
    name: 'Iced Coffee',
    type: 'Drinks',
    description: 'Cold refreshing iced coffee with a smooth taste',
    amount: 3.99,
    imageUrl: 'https://dummyimage.com/150x150/1e90ff/ffffff&text=Iced+Coffee',
  },
  {
    name: 'Biryani',
    type: 'Rice',
    description: 'Fragrant basmati rice with spiced meat',
    amount: 8.99,
    imageUrl: 'https://dummyimage.com/150x150/b5651d/ffffff&text=Biryani',
  },
  {
    name: 'Pizza Margherita',
    type: 'Pizza',
    description: 'Classic pizza with mozzarella, basil, and tomato sauce',
    amount: 9.99,
    imageUrl: 'https://dummyimage.com/150x150/dc143c/ffffff&text=Pizza',
  },
];

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(async () => {
    console.log('Connected to MongoDB');
    try {
      // Clear existing items
      await Food.deleteMany({});
      console.log('Cleared existing food items');

      // Insert new items
      await Food.insertMany(foodItems);
      console.log('✅ Food items inserted successfully!');
      process.exit(0);
    } catch (err) {
      console.error('❌ Error inserting food items:', err);
      process.exit(1);
    }
  })
  .catch(err => {
    console.error('❌ Error connecting to MongoDB:', err);
    process.exit(1);
  });
