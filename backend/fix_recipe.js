const mongoose = require('mongoose');
const Recipe = require('./models/Recipe.model');
require('dotenv').config({ path: __dirname + '/.env' });

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    const latest = await Recipe.findOne({ title: "Chicken Thali" }).sort({ createdAt: -1 });
    if (latest) {
      latest.nutrition = {
        calories: 650,
        protein: 45,
        carbohydrates: 55,
        fat: 22,
        fiber: 5,
        sugar: 4,
        sodium: 820
      };
      await latest.save();
      console.log('Fixed recipe nutrition:', latest.title);
    } else {
      console.log('Recipe not found');
    }
    process.exit(0);
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
