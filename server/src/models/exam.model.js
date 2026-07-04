const db = require('../config/db');

async function createExam({ group_id, title, exam_date, max_score }) {
  const [result] = await db.query(
    'INSERT INTO exams (group_id, title, exam_date, max_score) VALUES (?, ?, ?, ?)',
    [group_id, title, exam_date, max_score || 100]
  );
  return result.insertId;
}

async function byGroup(group_id) {
  const [rows] = await db.query('SELECT * FROM exams WHERE group_id = ? ORDER BY exam_date DESC', [group_id]);
  return rows;
}

async function saveResult(exam_id, student_id, score) {
  await db.query(
    `INSERT INTO exam_results (exam_id, student_id, score) VALUES (?, ?, ?)
     ON DUPLICATE KEY UPDATE score = VALUES(score)`,
    [exam_id, student_id, score]
  );
}

async function resultsByExam(exam_id) {
  const [rows] = await db.query(
    `SELECT er.*, u.full_name FROM exam_results er
     JOIN students s ON s.id = er.student_id
     JOIN users u ON u.id = s.user_id
     WHERE er.exam_id = ?`, [exam_id]
  );
  return rows;
}

async function resultsByStudent(student_id) {
  const [rows] = await db.query(
    `SELECT er.*, e.title, e.exam_date, e.max_score FROM exam_results er
     JOIN exams e ON e.id = er.exam_id
     WHERE er.student_id = ? ORDER BY e.exam_date DESC`, [student_id]
  );
  return rows;
}

module.exports = { createExam, byGroup, saveResult, resultsByExam, resultsByStudent };
