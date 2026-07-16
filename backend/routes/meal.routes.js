const express = require('express');
const router = express.Router();
const { placeholder } = require('../controllers/meal.controller');

router.get('/', placeholder);
router.post('/', placeholder);
router.put('/', placeholder);
router.delete('/', placeholder);

module.exports = router;
