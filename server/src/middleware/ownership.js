const db = require('../config/db');

// O'quvchi/ota-ona faqat o'ziga tegishli student_id ga kirishini tekshiradi.
// Admin va teacher (agar o'ziga biriktirilgan bo'lsa) o'tadi.
async function checkStudentAccess(req, res, next) {
  const studentId = req.params.id || req.params.studentId;
  const { role, id: userId } = req.user;

  if (role === 'admin') return next();

  if (role === 'teacher') {
    const [rows] = await db.query(
      'SELECT 1 FROM students s JOIN `groups` g ON g.id = s.group_id WHERE s.id = ? AND g.teacher_id = ?',
      [studentId, userId]
    );
    if (rows.length) return next();
    return res.status(403).json({ error: 'Bu o\'quvchi sizga biriktirilmagan' });
  }

  if (role === 'student') {
    const [rows] = await db.query('SELECT 1 FROM students WHERE id = ? AND user_id = ?', [studentId, userId]);
    if (rows.length) return next();
    return res.status(403).json({ error: 'Faqat o\'z ma\'lumotlaringizni ko\'ra olasiz' });
  }

  if (role === 'parent') {
    const [rows] = await db.query('SELECT 1 FROM parent_student WHERE student_id = ? AND parent_id = ?', [studentId, userId]);
    if (rows.length) return next();
    return res.status(403).json({ error: 'Faqat farzandingiz ma\'lumotini ko\'ra olasiz' });
  }

  return res.status(403).json({ error: 'Ruxsat yo\'q' });
}

module.exports = { checkStudentAccess };
