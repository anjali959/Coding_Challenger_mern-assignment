const conn = require('../models/db'); // ✅ Fixed path

exports.submitRating = (req, res) => {
  const { user_id, store_id, rating } = req.body;

  if (rating < 1 || rating > 5) {
    return res.status(400).json({ message: "Rating must be between 1 and 5" });
  }

  conn.query('SELECT * FROM ratings WHERE user_id = ? AND store_id = ?', [user_id, store_id], (err, rows) => {
    if (rows.length > 0) {
      conn.query('UPDATE ratings SET rating = ? WHERE user_id = ? AND store_id = ?', [rating, user_id, store_id], () => {
        res.json({ message: 'Rating updated' });
      });
    } else {
      conn.query('INSERT INTO ratings (user_id, store_id, rating) VALUES (?, ?, ?)', [user_id, store_id, rating], () => {
        res.json({ message: 'Rating submitted' });
      });
    }
  });
};

exports.getRatingsByStore = (req, res) => {
  const storeId = req.params.id;
  const ownerId = req.user.id;
  const sql = `
    SELECT u.name, r.rating
    FROM ratings r
    JOIN users u ON r.user_id = u.id
    WHERE r.store_id = ? AND EXISTS (
      SELECT 1 FROM stores s WHERE s.id = r.store_id AND s.owner_id = ?
    )`;

  conn.query(sql, [storeId, ownerId], (err, result) => {
    if (err) return res.sendStatus(500);
    res.json(result);
  });
};
