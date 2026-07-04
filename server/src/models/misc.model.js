const db = require('../config/db');

// ---- Announcements ----
async function createAnnouncement({ title, content, target_role, created_by }) {
  const [result] = await db.query(
    'INSERT INTO announcements (title, content, target_role, created_by) VALUES (?, ?, ?, ?)',
    [title, content, target_role || 'all', created_by]
  );
  return result.insertId;
}

async function listAnnouncements(role) {
  const [rows] = await db.query(
    `SELECT * FROM announcements WHERE target_role = 'all' OR target_role = ? ORDER BY created_at DESC`,
    [role]
  );
  return rows;
}

// ---- Teacher comments ----
async function addComment({ student_id, teacher_id, comment }) {
  await db.query('INSERT INTO teacher_comments (student_id, teacher_id, comment) VALUES (?, ?, ?)', [student_id, teacher_id, comment]);
}

async function commentsByStudent(student_id) {
  const [rows] = await db.query(
    `SELECT tc.*, u.full_name AS teacher_name FROM teacher_comments tc
     JOIN users u ON u.id = tc.teacher_id
     WHERE tc.student_id = ? ORDER BY tc.created_at DESC`, [student_id]
  );
  return rows;
}

// ---- Leads (CRM) ----
async function createLead({ full_name, phone, source, notes }) {
  const [result] = await db.query(
    'INSERT INTO leads (full_name, phone, source, notes) VALUES (?, ?, ?, ?)',
    [full_name, phone, source || null, notes || null]
  );
  return result.insertId;
}

async function listLeads() {
  const [rows] = await db.query('SELECT * FROM leads ORDER BY created_at DESC');
  return rows;
}

async function updateLeadStatus(id, status) {
  await db.query('UPDATE leads SET status = ? WHERE id = ?', [status, id]);
}

// ---- Materials ----
async function addMaterial({ group_id, title, file_url, uploaded_by }) {
  const [result] = await db.query(
    'INSERT INTO materials (group_id, title, file_url, uploaded_by) VALUES (?, ?, ?, ?)',
    [group_id, title, file_url, uploaded_by]
  );
  return result.insertId;
}

async function materialsByGroup(group_id) {
  const [rows] = await db.query('SELECT * FROM materials WHERE group_id = ? ORDER BY created_at DESC', [group_id]);
  return rows;
}

// ---- Notifications ----
async function createNotification({ user_id, type, message }) {
  await db.query('INSERT INTO notifications (user_id, type, message) VALUES (?, ?, ?)', [user_id, type, message]);
}

async function listNotifications(user_id) {
  const [rows] = await db.query('SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC LIMIT 50', [user_id]);
  return rows;
}

async function markNotificationRead(id) {
  await db.query('UPDATE notifications SET is_read = 1 WHERE id = ?', [id]);
}

// ---- Parent <-> Student ----
async function linkParentStudent(parent_id, student_id) {
  await db.query('INSERT IGNORE INTO parent_student (parent_id, student_id) VALUES (?, ?)', [parent_id, student_id]);
}

async function childrenOfParent(parent_id) {
  const [rows] = await db.query(
    `SELECT s.*, u.full_name, u.login FROM parent_student ps
     JOIN students s ON s.id = ps.student_id
     JOIN users u ON u.id = s.user_id
     WHERE ps.parent_id = ?`, [parent_id]
  );
  return rows;
}

module.exports = {
  createAnnouncement, listAnnouncements,
  addComment, commentsByStudent,
  createLead, listLeads, updateLeadStatus,
  addMaterial, materialsByGroup,
  createNotification, listNotifications, markNotificationRead,
  linkParentStudent, childrenOfParent
};
