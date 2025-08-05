const mysql = require('mysql2');
const conn = mysql.createPool({
  host: 'localhost',
  user: 'W3_87387_Anjali',
  password: 'manager',
  database: 'store_ratings'
});
module.exports = conn;
