const bcrypt = require('bcryptjs');
const userModel = require('../models/user.model');
const studentModel = require('../models/student.model');
const miscModel = require('../models/misc.model');

// Admin - istalgan rolga login/parol beradi
async function createUser(req, res) {
  const { role, login, password, full_name, phone, group_id, monthly_fee, payment_due_day } = req.body;
  if (!role || !login || !password || !full_name) {
    return res.status(400).json({ error: 'Barcha majburiy maydonlarni to\'ldiring' });
  }
  const existing = await userModel.findByLogin(login);
  if (existing) return res.status(400).json({ error: 'Bu login band' });

  const password_hash = await bcrypt.hash(password, 10);
  const userId = await userModel.createUser({ role, login, password_hash, full_name, phone });

  if (role === 'student') {
    await studentModel.createStudentProfile({ user_id: userId, group_id, monthly_fee, payment_due_day });
  }

  res.json({ success: true, id: userId });
}

async function listUsers(req, res) {
  const { role } = req.query;
  const users = await userModel.listByRole(role);
  res.json(users);
}

async function updateUser(req, res) {
  const { id } = req.params;
  const fields = { ...req.body };
  if (fields.password) {
    fields.password_hash = await bcrypt.hash(fields.password, 10);
    delete fields.password;
  }
  await userModel.updateUser(id, fields);
  res.json({ success: true });
}

async function deleteUser(req, res) {
  await userModel.deleteUser(req.params.id);
  res.json({ success: true });
}

async function resetPassword(req, res) {
  const { new_password } = req.body;
  const hash = await bcrypt.hash(new_password, 10);
  await userModel.setPassword(req.params.id, hash);
  res.json({ success: true });
}

async function linkParent(req, res) {
  const { parent_id, student_id } = req.body;
  await miscModel.linkParentStudent(parent_id, student_id);
  res.json({ success: true });
}

module.exports = { createUser, listUsers, updateUser, deleteUser, resetPassword, linkParent };
