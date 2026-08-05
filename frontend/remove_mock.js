const fs = require('fs');
['src/data/mockFeed.js', 'src/data/mockRecipes.js'].forEach(f => {
  let data = fs.readFileSync(f, 'utf8');
  data = data.replace(/\s*calories:\s*"\d+\s*kcal",?/g, '');
  fs.writeFileSync(f, data);
});
