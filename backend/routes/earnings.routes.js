const express = require('express');
const auth = require('../middlewares/auth');
const earningsController = require('../controllers/earnings.controller');

const router = express.Router();

router.get('/profile', auth, earningsController.getProfile);
router.post('/profile', auth, earningsController.updateProfile);
router.get('/summary', auth, earningsController.getSummary);
router.get('/recipes', auth, earningsController.getEarningsByRecipe);
router.get('/history', auth, earningsController.getTipHistory);

module.exports = router;
