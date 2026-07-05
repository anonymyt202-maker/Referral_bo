const mysql = require('mysql2/promise');
require('dotenv').config();

// Railway MySQL plugin quyidagi nomlar bilan variable beradi:
//   MYSQLHOST, MYSQLPORT, MYSQLUSER, MYSQLPASSWORD, MYSQLDATABASE
// Ba'zida MYSQL_URL / DATABASE_URL sifatida to'liq connection string ham beradi.
// Shu bilan birga o'zimiz DB_HOST / DB_USER kabi nomlarni ham qo'llab-quvvatlaymiz,
// shunda lokal .env bilan ham, Railway plugin bilan ham o'zgarishsiz ishlaydi.

const connectionString = process.env.MYSQL_URL || process.env.DATABASE_URL;

let pool;

if (connectionString) {
  // Railway ba'zan bitta to'liq URL beradi: mysql://user:pass@host:port/dbname
  pool = mysql.createPool(connectionString + (connectionString.includes('?') ? '&' : '?') + 'timezone=%2B05%3A00');
} else {
  const host = process.env.MYSQLHOST || process.env.DB_HOST || 'localhost';
  const port = process.env.MYSQLPORT || process.env.DB_PORT || 3306;
  const user = process.env.MYSQLUSER || process.env.DB_USER || 'root';
  const password = process.env.MYSQLPASSWORD || process.env.DB_PASSWORD || '';
  const database = process.env.MYSQLDATABASE || process.env.DB_NAME || 'railway';

  pool = mysql.createPool({
    host,
    port,
    user,
    password,
    database,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    timezone: '+05:00' // GMT+5 Uzbekiston
  });
}

module.exports = pool;
