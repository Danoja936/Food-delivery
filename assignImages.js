const mongoose = require('mongoose');
require('dotenv').config();
const Food = require('./models/FoodItem');
const fs = require('fs');
const path = require('path');

// MongoDB connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(async () => {
    console.log('Connected to MongoDB Atlas');
    
    try {
      // Get all available images in uploads folder
      const uploadsDir = path.join(__dirname, 'uploads');
      const imageFiles = fs.readdirSync(uploadsDir).filter(file => 
        /\.(jpg|jpeg|png|webp)$/i.test(file)
      );
      
      console.log(`Found ${imageFiles.length} images in uploads folder`);
      
      // Get all food items
      const foodItems = await Food.find();
      console.log(`Found ${foodItems.length} food items`);
      
      let imageIndex = 0;
      
      // Update each item
      for (const item of foodItems) {
        const currentFilename = item.imageUrl ? item.imageUrl.split('/').pop() : null;
        
        // Check if current image file exists
        if (currentFilename && imageFiles.includes(currentFilename)) {
          const newUrl = `http://localhost:5000/uploads/${currentFilename}`;
          console.log(`✓ ${item.name}: Using existing image ${currentFilename}`);
          await Food.findByIdAndUpdate(item._id, { imageUrl: newUrl });
        } else {
          // Assign an available image
          if (imageIndex < imageFiles.length) {
            const newUrl = `http://localhost:5000/uploads/${imageFiles[imageIndex]}`;
            console.log(`→ ${item.name}: Assigned new image ${imageFiles[imageIndex]}`);
            await Food.findByIdAndUpdate(item._id, { imageUrl: newUrl });
            imageIndex++;
          } else {
            console.log(`✗ ${item.name}: No image available`);
          }
        }
      }
      
      console.log('\nImage assignment complete!');
      process.exit(0);
    } catch (error) {
      console.error('Error:', error);
      process.exit(1);
    }
  })
  .catch(err => {
    console.error('Error connecting to MongoDB:', err);
    process.exit(1);
  });
