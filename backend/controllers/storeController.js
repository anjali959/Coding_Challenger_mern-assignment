const conn = require('../models/db'); // ✅ Fixed path

exports.addStore = (req, res) => {
  const { name, address, owner_id } = req.body;
  conn.query('INSERT INTO stores (name, address, owner_id) VALUES (?, ?, ?)', 
  [name, address, owner_id], 
  (err, result) => {
    if (err) return res.sendStatus(500);
    res.json({ message: 'Store added' });
  });
};

exports.getStores = (req, res) => {
  const { search } = req.query;
  let sql = `
    SELECT s.*, ROUND(AVG(r.rating),1) AS avg_rating
    FROM stores s
    LEFT JOIN ratings r ON s.id = r.store_id`;

  if (search) {
    sql += ' WHERE s.name LIKE ? OR s.address LIKE ?';
  }
  sql += ' GROUP BY s.id';

  conn.query(sql, search ? [`%${search}%`, `%${search}%`] : [], (err, result) => {
    if (err) return res.sendStatus(500);
    res.json(result);
  });
};

exports.getStoresWithUserRating = (req, res) => {
  const userId = req.params.userId;

  const sql = `
    SELECT s.*, ROUND(AVG(r.rating), 1) AS avg_rating,
      (SELECT rating FROM ratings WHERE user_id = ? AND store_id = s.id) AS my_rating
    FROM stores s
    LEFT JOIN ratings r ON s.id = r.store_id
    GROUP BY s.id`;

  conn.query(sql, [userId], (err, result) => {
    if (err) return res.sendStatus(500);
    res.json(result);
  });
};
