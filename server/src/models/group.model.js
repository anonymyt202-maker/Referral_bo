const db = require('../config/db');

async function createGroup({ name, subject_id, teacher_id }) {
  const [result] = await db.query('INSERT INTO `groups` (name, subject_id, teacher_id) VALUES (?, ?, ?)', [name, subject_id || null, teacher_id || null]);
  return result.insertId;
}

async function listAll() {
  const [rows] = await db.query(
    'SELECT g.*, s.name AS subject_name, u.full_name AS teacher_name ' +
    'FROM `groups` g ' +
    'LEFT JOIN subjects s ON s.id = g.subject_id ' +
    'LEFT JOIN users u ON u.id = g.teacher_id ' +
    'ORDER BY g.created_at DESC'
  );
  return rows;
}

async function listByTeacher(teacher_id) {
  const [rows] = await db.query('SELECT * FROM `groups` WHERE teacher_id = ?', [teacher_id]);
  return rows;
}

async function findById(id) {
  const [rows] = await db.query('SELECT * FROM `groups` WHERE id = ?', [id]);
  return rows[0];
}

async function updateGroup(id, fields) {
  const keys = Object.keys(fields);
  if (!keys.length) return;
  const setClause = keys.map(k => `${k} = ?`).join(', ');
  const values = keys.map(k => fields[k]);
  await db.query('UPDATE `groups` SET ' + setClause + ' WHERE id = ?', [...values, id]);
}

async function deleteGroup(id) {
  await db.query('DELETE FROM `groups` WHERE id = ?', [id]);
}

// Subjects
async function listSubjects() {
  const [rows] = await db.query('SELECT * FROM subjects ORDER BY name');
  return rows;
}

async function createSubject(name) {
  const [result] = await db.query('INSERT INTO subjects (name) VALUES (?)', [name]);
  return result.insertId;
}

async function assignTeacherSubject(teacher_id, subject_id) {
  await db.query('INSERT IGNORE INTO teacher_subjects (teacher_id, subject_id) VALUES (?, ?)', [teacher_id, subject_id]);
}

async function teacherSubjects(teacher_id) {
  const [rows] = await db.query(
    `SELECT s.* FROM teacher_subjects ts JOIN subjects s ON s.id = ts.subject_id WHERE ts.teacher_id = ?`, [teacher_id]
  );
  return rows;
}

module.exports = {
  createGroup, listAll, listByTeacher, findById, updateGroup, deleteGroup,
  listSubjects, createSubject, assignTeacherSubject, teacherSubjects
};
