const db = require('../config/db');

async function createHomework({ group_id, title, description, due_date, created_by }) {
  const [result] = await db.query(
    'INSERT INTO homework (group_id, title, description, due_date, created_by) VALUES (?, ?, ?, ?, ?)',
    [group_id, title, description, due_date, created_by]
  );
  // auto-create submission rows for all students in group
  const [students] = await db.query('SELECT id FROM students WHERE group_id = ?', [group_id]);
  for (const s of students) {
    await db.query('INSERT INTO homework_submissions (homework_id, student_id) VALUES (?, ?)', [result.insertId, s.id]);
  }
  return result.insertId;
}

async function byGroup(group_id) {
  const [rows] = await db.query('SELECT * FROM homework WHERE group_id = ? ORDER BY due_date DESC', [group_id]);
  return rows;
}

async function byStudent(student_id) {
  const [rows] = await db.query(
    `SELECT h.*, hs.status, hs.grade, hs.teacher_comment, hs.id AS submission_id
     FROM homework_submissions hs
     JOIN homework h ON h.id = hs.homework_id
     WHERE hs.student_id = ?
     ORDER BY h.due_date DESC`, [student_id]
  );
  return rows;
}

async function updateSubmission(id, fields) {
  const keys = Object.keys(fields);
  const setClause = keys.map(k => `${k} = ?`).join(', ');
  const values = keys.map(k => fields[k]);
  await db.query(`UPDATE homework_submissions SET ${setClause} WHERE id = ?`, [...values, id]);
}

module.exports = { createHomework, byGroup, byStudent, updateSubmission };
