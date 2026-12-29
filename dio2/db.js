// Zajednička konekcija na bazu. Podaci su podešeni za XAMPP (root bez lozinke).
// Ako imate lozinku, upišite je ovdje u polje password.
const mysql = require('mysql');

module.exports = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'wt_lv9',
  charset: 'utf8mb4'
});
