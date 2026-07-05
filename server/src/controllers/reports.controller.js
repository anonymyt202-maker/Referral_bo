const db = require('../config/db');

async function overview(req, res) {
  const [[activeStudents]] = await db.query(
    "SELECT COUNT(*) AS cnt FROM students s JOIN users u ON u.id = s.user_id WHERE u.is_active = 1"
  );

  const [[avgAttendance]] = await db.query(
    "SELECT ROUND(AVG(CASE WHEN status IN ('present','late') THEN 100 ELSE 0 END), 1) AS pct " +
    "FROM attendance WHERE date >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)"
  );

  const [[paymentsSummary]] = await db.query(
    "SELECT " +
    "  SUM(CASE WHEN status = 'paid' THEN amount ELSE 0 END) AS total_paid, " +
    "  SUM(CASE WHEN status = 'pending' THEN amount ELSE 0 END) AS total_pending, " +
    "  SUM(CASE WHEN status = 'overdue' THEN amount ELSE 0 END) AS total_overdue " +
    "FROM payments WHERE month = DATE_FORMAT(CURDATE(), '%Y-%m')"
  );

  const [teacherRatings] = await db.query(
    "SELECT u.full_name, COUNT(DISTINCT g.id) AS group_count " +
    "FROM users u LEFT JOIN `groups` g ON g.teacher_id = u.id " +
    "WHERE u.role = 'teacher' GROUP BY u.id"
  );

  const [groupProfitability] = await db.query(
    "SELECT g.name, " +
    "  COALESCE(SUM(CASE WHEN p.status = 'paid' THEN p.amount ELSE 0 END), 0) AS revenue, " +
    "  COUNT(DISTINCT s.id) AS student_count " +
    "FROM `groups` g " +
    "LEFT JOIN students s ON s.group_id = g.id " +
    "LEFT JOIN payments p ON p.student_id = s.id AND p.month = DATE_FORMAT(CURDATE(), '%Y-%m') " +
    "GROUP BY g.id"
  );

  res.json({
    activeStudents: activeStudents.cnt,
    avgAttendance: avgAttendance.pct || 0,
    paymentsSummary,
    teacherRatings,
    groupProfitability
  });
}

module.exports = { overview };
