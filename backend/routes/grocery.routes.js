const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const groceryController = require('../controllers/grocery.controller');

// All grocery routes require authentication
router.use(auth);

router.get('/', groceryController.getGroceryList);
router.post('/generate', groceryController.generateList); // Works as refresh too
router.post('/refresh', groceryController.generateList); 
router.patch('/item/:itemId', groceryController.toggleItem);
router.post('/item', groceryController.addManualItem);
router.delete('/item/:itemId', groceryController.deleteItem);

module.exports = router;
