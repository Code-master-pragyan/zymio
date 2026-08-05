const mongoose = require('mongoose');
const Recipe = require('./models/Recipe.model');

mongoose.connect('mongodb+srv://pragyanlahkar28_db_user:8haUj54m6ffhE6nR@zymio.agfhecd.mongodb.net/?appName=zymio')
  .then(async () => {
    const latest = await Recipe.findOne().sort({ createdAt: -1 }).lean();
    console.log(JSON.stringify(latest, null, 2));
    process.exit(0);
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
