const jwt = require('jsonwebtoken');
require('dotenv').config();

function authRequired(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Tizimga kirish talab qilinadi' });
  }
  const token = header.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // { id, role, login, full_name }
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Sessiya muddati tugagan, qaytadan kiring' });
  }
}

module.exports = { authRequired };
