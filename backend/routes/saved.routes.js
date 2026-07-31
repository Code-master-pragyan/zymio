const express = require('express');
const { toggleSave, getSavedRecipes } = require('../controllers/saved.controller');
const auth = require('../middlewares/auth');

const savedActionRouter = express.Router();
const savedQueryRouter = express.Router();

// Toggle save/unsave on a post
savedActionRouter.post('/:postId/save', auth, toggleSave);

// Get saved recipes collection
savedQueryRouter.get('/', auth, getSavedRecipes);

module.exports = { savedActionRouter, savedQueryRouter };
