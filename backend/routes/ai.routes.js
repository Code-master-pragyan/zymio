const express = require('express');
const router = express.Router();
const { getRecipeSuggestions } = require('../controllers/ai.controller');
const auth = require('../middlewares/auth');

router.post('/recipe-suggestions', auth, getRecipeSuggestions);

module.exports = router;
