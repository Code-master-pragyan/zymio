const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const { searchRecipes } = require('../controllers/search.controller');

router.get('/recipes', auth, searchRecipes);

module.exports = router;
