const db = require('../config/db');

async function createPayment({ student_id, amount, month, due_date, status = 'pending' }) {
  const [result] = await db.query(
    `INSERT INTO payments (student_id, amount, month, due_date, status)
     VALUES (?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE amount = VALUES(amount), due_date = VALUES(due_date)`,
    [student_id, amount, month, due_date, status]
  );
  return result.insertId;
}

async function markPaid(id) {
  await db.query(`UPDATE payments SET status = 'paid', paid_at = NOW() WHERE id = ?`, [id]);
}

async function markOverdueForPast(today) {
  await db.query(`UPDATE payments SET status = 'overdue' WHERE status = 'pending' AND due_date < ?`, [today]);
}

async function byStudent(student_id) {
  const [rows] = await db.query('SELECT * FROM payments WHERE student_id = ? ORDER BY month DESC', [student_id]);
  return rows;
}

async function listAll({ status = null } = {}) {
  let query = `
    SELECT p.*, u.full_name, u.phone
    FROM payments p
    JOIN students s ON s.id = p.student_id
    JOIN users u ON u.id = s.user_id
  `;
  const params = [];
  if (status) {
    query += ' WHERE p.status = ?';
    params.push(status);
  }
  query += ' ORDER BY p.due_date ASC';
  const [rows] = await db.query(query, params);
  return rows;
}

async function upcomingDue(daysAhead = 3) {
  const [rows] = await db.query(
    `SELECT p.*, u.full_name, u.telegram_id, u.phone
     FROM payments p
     JOIN students s ON s.id = p.student_id
     JOIN users u ON u.id = s.user_id
     WHERE p.status = 'pending' AND p.due_date <= DATE_ADD(CURDATE(), INTERVAL ? DAY)`,
    [daysAhead]
  );
  return rows;
}

module.exports = { createPayment, markPaid, markOverdueForPast, byStudent, listAll, upcomingDue };
