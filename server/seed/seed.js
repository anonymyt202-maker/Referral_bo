require('dotenv').config();
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const mysql = require('mysql2/promise');

function buildConnectionConfig() {
  const connectionString = process.env.MYSQL_URL || process.env.DATABASE_URL;
  if (connectionString) return connectionString;

  return {
    host: process.env.MYSQLHOST || process.env.DB_HOST || 'localhost',
    port: process.env.MYSQLPORT || process.env.DB_PORT || 3306,
    user: process.env.MYSQLUSER || process.env.DB_USER || 'root',
    password: process.env.MYSQLPASSWORD || process.env.DB_PASSWORD || '',
    database: process.env.MYSQLDATABASE || process.env.DB_NAME || 'railway',
    multipleStatements: true
  };
}

async function run() {
  const config = buildConnectionConfig();
  const connection = typeof config === 'string'
    ? await mysql.createConnection(config)
    : await mysql.createConnection({ ...config, multipleStatements: true });

  console.log('[seed] Migratsiya ishga tushmoqda...');
  const sql = fs.readFileSync(path.join(__dirname, '../migrations/001_init.sql'), 'utf8');
  await connection.query(sql);
  console.log('[seed] Jadvallar yaratildi.');

  // Admin foydalanuvchi
  const adminLogin = process.env.SEED_ADMIN_LOGIN || 'admin';
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || 'admin123';
  const adminHash = await bcrypt.hash(adminPassword, 10);

  const [existing] = await connection.query('SELECT id FROM users WHERE login = ?', [adminLogin]);
  if (!existing.length) {
    await connection.query(
      `INSERT INTO users (role, login, password_hash, full_name) VALUES ('admin', ?, ?, 'Super Admin')`,
      [adminLogin, adminHash]
    );
    console.log(`[seed] Admin yaratildi -> login: ${adminLogin} / parol: ${adminPassword}`);
  } else {
    console.log('[seed] Admin allaqachon mavjud, o\'tkazib yuborildi.');
  }

  // Namuna fan
  const [subjects] = await connection.query('SELECT id FROM subjects LIMIT 1');
  if (!subjects.length) {
    await connection.query(`INSERT INTO subjects (name) VALUES ('Matematika'), ('Ingliz tili'), ('IELTS')`);
    console.log('[seed] Namuna fanlar qo\'shildi.');
  }

  await connection.end();
  console.log('[seed] Tayyor.');
}

run().catch((err) => {
  console.error('[seed] Xatolik:', err);
  process.exit(1);
});
