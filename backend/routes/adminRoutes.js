const express = require('express');
const router = express.Router();
const { dashboard, allUsers, allStores } = require('../controllers/adminController');
const { authenticateToken, authorizeRole } = require('../middleware/authMiddleware');

router.get('/dashboard', authenticateToken, authorizeRole('admin'), dashboard);
router.get('/users', authenticateToken, authorizeRole('admin'), allUsers);
router.get('/stores', authenticateToken, authorizeRole('admin'), allStores);

module.exports = router;
