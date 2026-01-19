const mongoose = require('mongoose');
require('dotenv').config();
const Food = require('./models/FoodItem');

// MongoDB connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(async () => {
    console.log('Connected to MongoDB Atlas');
    
    try {
      // Get all food items
      const foodItems = await Food.find();
      console.log(`Found ${foodItems.length} food items`);
      
      // Update each item's image URL
      for (const item of foodItems) {
        if (item.imageUrl) {
          // Extract just the filename from the URL
          const filename = item.imageUrl.split('/').pop();
          const newUrl = `http://localhost:5000/uploads/${filename}`;
          
          console.log(`Updating ${item.name}: ${item.imageUrl} -> ${newUrl}`);
          
          await Food.findByIdAndUpdate(item._id, { imageUrl: newUrl });
        }
      }
      
      console.log('All image URLs updated successfully!');
      process.exit(0);
    } catch (error) {
      console.error('Error updating image URLs:', error);
      process.exit(1);
    }
  })
  .catch(err => {
    console.error('Error connecting to MongoDB:', err);
    process.exit(1);
  });
