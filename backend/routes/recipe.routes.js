const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const {
  createRecipe,
  getRecipeById,
  updateRecipe,
  deleteRecipe,
  getUserRecipes
} = require('../controllers/recipe.controller');

// Order matters
router.get('/user/:username', getUserRecipes);

router.post('/', auth, createRecipe);
router.get('/:id', getRecipeById);
router.put('/:id', auth, updateRecipe);
router.delete('/:id', auth, deleteRecipe);

module.exports = router;
