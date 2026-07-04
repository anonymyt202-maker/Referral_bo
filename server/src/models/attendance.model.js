const db = require('../config/db');

async function markAttendance({ student_id, group_id, date, status, marked_by }) {
  await db.query(
    `INSERT INTO attendance (student_id, group_id, date, status, marked_by)
     VALUES (?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE status = VALUES(status), marked_by = VALUES(marked_by)`,
    [student_id, group_id, date, status, marked_by]
  );
}

async function bulkMark(records, marked_by) {
  for (const r of records) {
    await markAttendance({ ...r, marked_by });
  }
}

async function byGroupAndDate(group_id, date) {
  const [rows] = await db.query(
    `SELECT a.*, u.full_name FROM attendance a
     JOIN students s ON s.id = a.student_id
     JOIN users u ON u.id = s.user_id
     WHERE a.group_id = ? AND a.date = ?`, [group_id, date]
  );
  return rows;
}

async function byStudent(student_id, from = null, to = null) {
  let query = 'SELECT * FROM attendance WHERE student_id = ?';
  const params = [student_id];
  if (from && to) {
    query += ' AND date BETWEEN ? AND ?';
    params.push(from, to);
  }
  query += ' ORDER BY date DESC';
  const [rows] = await db.query(query, params);
  return rows;
}

async function overallPercentage(student_id) {
  const [rows] = await db.query(
    `SELECT
       COUNT(*) AS total,
       SUM(CASE WHEN status IN ('present','late') THEN 1 ELSE 0 END) AS attended
     FROM attendance WHERE student_id = ?`, [student_id]
  );
  const { total, attended } = rows[0];
  if (!total) return 0;
  return Math.round((attended / total) * 100);
}

module.exports = { markAttendance, bulkMark, byGroupAndDate, byStudent, overallPercentage };
