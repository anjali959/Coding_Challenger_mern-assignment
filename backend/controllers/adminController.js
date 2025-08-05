const conn = require('../models/db'); // ✅ Fixed path

exports.dashboard = (req, res) => {
  const data = {};

  conn.query('SELECT COUNT(*) AS userCount FROM users', (err, result) => {
    if (err) return res.sendStatus(500);
    data.users = result[0].userCount;

    conn.query('SELECT COUNT(*) AS storeCount FROM stores', (err2, result2) => {
      if (err2) return res.sendStatus(500);
      data.stores = result2[0].storeCount;

      conn.query('SELECT COUNT(*) AS ratingCount FROM ratings', (err3, result3) => {
        if (err3) return res.sendStatus(500);
        data.ratings = result3[0].ratingCount;

        res.json(data);
      });
    });
  });
};

exports.allUsers = (req, res) => {
  conn.query('SELECT id, name, email, address, role FROM users', (err, users) => {
    if (err) return res.sendStatus(500);
    res.json(users);
  });
};

exports.allStores = (req, res) => {
  const sql = `
    SELECT s.id, s.name, s.address, u.email AS owner_email,
           ROUND(AVG(r.rating), 1) AS avg_rating
    FROM stores s
    JOIN users u ON s.owner_id = u.id
    LEFT JOIN ratings r ON s.id = r.store_id
    GROUP BY s.id`;

  conn.query(sql, (err, stores) => {
    if (err) return res.sendStatus(500);
    res.json(stores);
  });
};
