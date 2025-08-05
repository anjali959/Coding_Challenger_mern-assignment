const conn = require('../models/db'); // ✅ Fixed path
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.login = (req, res) => {
  const { userName, password } = req.body;

  conn.query('SELECT * FROM users WHERE email = ?', [userName], async (err, result) => {
    if (err || result.length === 0) return res.sendStatus(401);

    const user = result[0];
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.sendStatus(403);

    const token = jwt.sign({ id: user.id, role: user.role }, 'SECRET_KEY');
    res.json({ token, role: user.role });
  });
};
