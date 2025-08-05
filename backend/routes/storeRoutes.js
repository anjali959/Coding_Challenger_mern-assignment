const express = require('express');
const { addStore, getStores, getStoresWithUserRating } = require('../controllers/storeController');
const { authenticateToken } = require('../middleware/authMiddleware');

const router = express.Router();
router.post('/', authenticateToken, addStore);
router.get('/', getStores);
router.get('/user/:userId', authenticateToken, getStoresWithUserRating);

module.exports = router;
