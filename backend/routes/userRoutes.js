const express = require('express');
const { register, getAll, changePassword } = require('../controllers/userController');
const { authenticateToken, authorizeRole } = require('../middleware/authMiddleware');

const router = express.Router();
router.post('/register', register);
router.get('/', authenticateToken, authorizeRole('admin'), getAll);
router.patch('/change-password', authenticateToken, changePassword);

module.exports = router;
