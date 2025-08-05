const express = require('express');
const { submitRating, getRatingsByStore } = require('../controllers/ratingController');
const { authenticateToken, authorizeRole } = require('../middleware/authMiddleware');

const router = express.Router();
router.post('/', authenticateToken, submitRating);
router.get('/store/:id', authenticateToken, authorizeRole('owner'), getRatingsByStore);

module.exports = router;
