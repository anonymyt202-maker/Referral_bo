const db = require('../config/db');

async function findByLogin(login) {
  const [rows] = await db.query('SELECT * FROM users WHERE login = ? AND is_active = 1', [login]);
  return rows[0];
}

async function findById(id) {
  const [rows] = await db.query('SELECT * FROM users WHERE id = ?', [id]);
  return rows[0];
}

async function createUser({ role, login, password_hash, full_name, phone, telegram_id }) {
  const [result] = await db.query(
    'INSERT INTO users (role, login, password_hash, full_name, phone, telegram_id) VALUES (?, ?, ?, ?, ?, ?)',
    [role, login, password_hash, full_name, phone || null, telegram_id || null]
  );
  return result.insertId;
}

async function listByRole(role) {
  const [rows] = await db.query('SELECT id, login, full_name, phone, is_active, created_at FROM users WHERE role = ? ORDER BY created_at DESC', [role]);
  return rows;
}

async function updateUser(id, fields) {
  const keys = Object.keys(fields);
  if (!keys.length) return;
  const setClause = keys.map(k => `${k} = ?`).join(', ');
  const values = keys.map(k => fields[k]);
  await db.query(`UPDATE users SET ${setClause} WHERE id = ?`, [...values, id]);
}

async function deleteUser(id) {
  await db.query('DELETE FROM users WHERE id = ?', [id]);
}

async function setPassword(id, password_hash) {
  await db.query('UPDATE users SET password_hash = ? WHERE id = ?', [password_hash, id]);
}

module.exports = { findByLogin, findById, createUser, listByRole, updateUser, deleteUser, setPassword };
