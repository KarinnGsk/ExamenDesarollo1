const mysql = require('mysql2');
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Karinmolina2005',
  database: 'producto'
});
db.connect(err => {
  if (err) throw err;
});
module.exports = db;
