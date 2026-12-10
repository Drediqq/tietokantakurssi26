const mariadb = require('mariadb');
require('dotenv').config();

// nämä luetaan .env tiedostosta
const db = mariadb.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'user',
  password: process.env.DB_PASSWORD || 'password',
  database: process.env.DB_NAME || 'database',
  connectionLimit: 5,
  bigIntAsNumber: true
});

db.getConnection()
  .then(conn => {
    console.log('Tietokanta toimii');
    conn.release();
  })
  .catch(err => {
    console.error('Paskan möivät, ', err);
  });
module.exports = db;
