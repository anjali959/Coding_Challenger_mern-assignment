// middleware/authMiddleware.js

const jwt = require('jsonwebtoken');

// Middleware to authenticate token
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    console.log("🔐 No token provided");
    return res.status(401).json({ message: 'Access denied. Token missing.' });
  }

  jwt.verify(token, 'SECRET_KEY', (err, user) => {
    if (err) {
      console.log("❌ Token verification failed:", err.message);
      return res.status(403).json({ message: 'Invalid or expired token.' });
    }

    req.user = user;
    console.log("✅ Authenticated user:", user);
    next();
  });
}

// Middleware to authorize based on roles
function authorizeRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      console.log("⛔ Forbidden: User role not authorized:", req.user?.role);
      return res.status(403).json({ message: 'Forbidden: Insufficient role.' });
    }
    next();
  };
}

module.exports = { authenticateToken, authorizeRole };
