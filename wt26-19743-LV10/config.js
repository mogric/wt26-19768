// Podaci za bazu, podešeni za XAMPP (root bez lozinke)
module.exports = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'wt_lv10'
};
