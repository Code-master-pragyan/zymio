const express = require('express');
const router = express.Router();
const { shareRecipePreview } = require('../controllers/recipe.controller');

router.get('/recipe/:id', shareRecipePreview);

module.exports = router;
