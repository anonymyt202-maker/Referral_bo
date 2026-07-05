const db = require('../config/db');

async function createStudentProfile({ user_id, group_id, monthly_fee, payment_due_day }) {
  const [result] = await db.query(
    'INSERT INTO students (user_id, group_id, monthly_fee, payment_due_day) VALUES (?, ?, ?, ?)',
    [user_id, group_id || null, monthly_fee || 0, payment_due_day || 10]
  );
  return result.insertId;
}

async function findByUserId(user_id) {
  const [rows] = await db.query('SELECT * FROM students WHERE user_id = ?', [user_id]);
  return rows[0];
}

async function findById(id) {
  const [rows] = await db.query(
    'SELECT s.*, u.full_name, u.login, u.phone, g.name AS group_name ' +
    'FROM students s ' +
    'JOIN users u ON u.id = s.user_id ' +
    'LEFT JOIN `groups` g ON g.id = s.group_id ' +
    'WHERE s.id = ?', [id]
  );
  return rows[0];
}

async function listAll() {
  const [rows] = await db.query(
    'SELECT s.*, u.full_name, u.login, u.phone, u.is_active, g.name AS group_name ' +
    'FROM students s ' +
    'JOIN users u ON u.id = s.user_id ' +
    'LEFT JOIN `groups` g ON g.id = s.group_id ' +
    'ORDER BY u.full_name'
  );
  return rows;
}

async function listByGroup(group_id) {
  const [rows] = await db.query(
    `SELECT s.*, u.full_name, u.login, u.phone
     FROM students s JOIN users u ON u.id = s.user_id
     WHERE s.group_id = ?`, [group_id]
  );
  return rows;
}

async function listByTeacher(teacher_id) {
  const [rows] = await db.query(
    'SELECT DISTINCT s.*, u.full_name, u.login, u.phone, g.name AS group_name, g.id AS group_id ' +
    'FROM students s ' +
    'JOIN users u ON u.id = s.user_id ' +
    'JOIN `groups` g ON g.id = s.group_id ' +
    'WHERE g.teacher_id = ?', [teacher_id]
  );
  return rows;
}

async function updateStudent(id, fields) {
  const keys = Object.keys(fields);
  if (!keys.length) return;
  const setClause = keys.map(k => `${k} = ?`).join(', ');
  const values = keys.map(k => fields[k]);
  await db.query(`UPDATE students SET ${setClause} WHERE id = ?`, [...values, id]);
}

async function addPoints(student_id, points, reason, given_by) {
  await db.query('INSERT INTO points_history (student_id, points, reason, given_by) VALUES (?, ?, ?, ?)', [student_id, points, reason, given_by]);
  await db.query('UPDATE students SET rating_points = rating_points + ? WHERE id = ?', [points, student_id]);
}

async function pointsHistory(student_id) {
  const [rows] = await db.query('SELECT * FROM points_history WHERE student_id = ? ORDER BY created_at DESC', [student_id]);
  return rows;
}

async function leaderboard(group_id = null) {
  const query = group_id
    ? `SELECT s.id, u.full_name, s.rating_points FROM students s JOIN users u ON u.id = s.user_id WHERE s.group_id = ? ORDER BY s.rating_points DESC LIMIT 50`
    : `SELECT s.id, u.full_name, s.rating_points FROM students s JOIN users u ON u.id = s.user_id ORDER BY s.rating_points DESC LIMIT 50`;
  const [rows] = group_id ? await db.query(query, [group_id]) : await db.query(query);
  return rows;
}

module.exports = {
  createStudentProfile, findByUserId, findById, listAll, listByGroup,
  listByTeacher, updateStudent, addPoints, pointsHistory, leaderboard
};
