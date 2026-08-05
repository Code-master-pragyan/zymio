const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const {
  getMealPlan,
  updateMealSlot,
  removeMealSlot
} = require('../controllers/meal.controller');

router.get('/week', auth, getMealPlan);
router.put('/', auth, updateMealSlot);
router.delete('/', auth, removeMealSlot);

module.exports = router;
