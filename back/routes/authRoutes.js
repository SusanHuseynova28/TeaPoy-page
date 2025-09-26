const express = require('express');
const { register, getUserProfile } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', register);
router.get('/profile', protect, getUserProfile);

module.exports = router;