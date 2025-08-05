const conn = require('../models/db'); // ✅ Fixed path
const bcrypt = require('bcryptjs');

exports.register = async (req, res) => {
  const { name, email, address, password, role } = req.body;
  const hash = await bcrypt.hash(password, 10);

  conn.query('INSERT INTO users (name, email, address, password, role) VALUES (?, ?, ?, ?, ?)', 
  [name, email, address, hash, role], 
  (err, result) => {
    if (err) return res.sendStatus(500);
    res.json({ message: 'User registered' });
  });
};

exports.getAll = (req, res) => {
  const { name, email, role, address } = req.query;
  let query = 'SELECT id, name, email, address, role FROM users WHERE 1=1';
  let params = [];

  if (name) {
    query += ' AND name LIKE ?';
    params.push(`%${name}%`);
  }
  if (email) {
    query += ' AND email LIKE ?';
    params.push(`%${email}%`);
  }
  if (role) {
    query += ' AND role = ?';
    params.push(role);
  }
  if (address) {
    query += ' AND address LIKE ?';
    params.push(`%${address}%`);
  }

  conn.query(query, params, (err, rows) => {
    if (err) return res.sendStatus(500);
    res.json(rows);
  });
};

exports.changePassword = async (req, res) => {
  const { oldPassword, newPassword } = req.body;
  const userId = req.user.id;

  conn.query('SELECT password FROM users WHERE id = ?', [userId], async (err, results) => {
    if (err || results.length === 0) return res.sendStatus(404);

    const valid = await bcrypt.compare(oldPassword, results[0].password);
    if (!valid) return res.status(403).json({ message: 'Old password incorrect' });

    const hashed = await bcrypt.hash(newPassword, 10);
    conn.query('UPDATE users SET password = ? WHERE id = ?', [hashed, userId], (err) => {
      if (err) return res.sendStatus(500);
      res.json({ message: 'Password changed successfully' });
    });
  });
};
