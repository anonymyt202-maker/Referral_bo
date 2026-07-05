const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const db = require('../config/db');

// Server har safar ishga tushganda chaqiriladi.
// Jadvallar mavjud bo'lsa hech narsa qilmaydi (CREATE TABLE IF NOT EXISTS),
// admin mavjud bo'lsa qayta yaratmaydi. Shuning uchun xavfsiz va
// qayta-qayta ishga tushirilaveradi (Railway redeploy qilganda ham).
async function ensureDatabaseReady() {
  try {
    console.log('[auto-migrate] Baza tekshirilmoqda...');

    const sqlPath = path.join(__dirname, '../../migrations/001_init.sql');
    const sql = fs.readFileSync(sqlPath, 'utf8');

    // db.js pool bo'lgani uchun query() orqali multi-statement ishlamasligi mumkin,
    // shuning uchun statement'larni ';' bo'yicha bo'lib, birma-bir ishga tushiramiz.
    const statements = sql
      .split(';')
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    for (const stmt of statements) {
      await db.query(stmt);
    }
    console.log('[auto-migrate] Jadvallar tayyor.');

    // Admin mavjudligini tekshirish
    const adminLogin = process.env.SEED_ADMIN_LOGIN || 'admin';
    const adminPassword = process.env.SEED_ADMIN_PASSWORD || 'admin123';

    const [existing] = await db.query('SELECT id FROM users WHERE login = ?', [adminLogin]);
    if (!existing.length) {
      const hash = await bcrypt.hash(adminPassword, 10);
      await db.query(
        `INSERT INTO users (role, login, password_hash, full_name) VALUES ('admin', ?, ?, 'Super Admin')`,
        [adminLogin, hash]
      );
      console.log(`[auto-migrate] Admin yaratildi -> login: ${adminLogin} / parol: ${adminPassword}`);
    } else {
      console.log('[auto-migrate] Admin allaqachon mavjud.');
    }

    // Namuna fanlar (agar bo'lmasa)
    const [subjects] = await db.query('SELECT id FROM subjects LIMIT 1');
    if (!subjects.length) {
      await db.query(`INSERT INTO subjects (name) VALUES ('Matematika'), ('Ingliz tili'), ('IELTS')`);
      console.log('[auto-migrate] Namuna fanlar qo\'shildi.');
    }
  } catch (err) {
    console.error('[auto-migrate] Xatolik (baza ulanishini tekshiring):', err.message);
    throw err;
  }
}

module.exports = { ensureDatabaseReady };
