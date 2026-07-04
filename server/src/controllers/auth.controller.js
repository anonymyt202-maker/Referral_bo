const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const userModel = require('../models/user.model');
require('dotenv').config();

async function login(req, res) {
  const { login, password } = req.body;
  if (!login || !password) {
    return res.status(400).json({ error: 'Login va parolni kiriting' });
  }

  const user = await userModel.findByLogin(login);
  if (!user) {
    // Aniq talab: kimga login/parol berilmagan bo'lsa yoki noto'g'ri bo'lsa - "login yoki parol xato"
    return res.status(401).json({ error: 'Login yoki parol xato' });
  }

  const match = await bcrypt.compare(password, user.password_hash);
  if (!match) {
    return res.status(401).json({ error: 'Login yoki parol xato' });
  }

  const payload = { id: user.id, role: user.role, login: user.login, full_name: user.full_name };
  const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '12h' });

  res.json({ token, user: payload });
}

async function me(req, res) {
  const user = await userModel.findById(req.user.id);
  if (!user) return res.status(404).json({ error: 'Foydalanuvchi topilmadi' });
  const { password_hash, ...safeUser } = user;
  res.json(safeUser);
}

async function changePassword(req, res) {
  const { old_password, new_password } = req.body;
  const user = await userModel.findById(req.user.id);
  const match = await bcrypt.compare(old_password, user.password_hash);
  if (!match) return res.status(400).json({ error: 'Eski parol noto\'g\'ri' });
  const hash = await bcrypt.hash(new_password, 10);
  await userModel.setPassword(user.id, hash);
  res.json({ success: true });
}

module.exports = { login, me, changePassword };
