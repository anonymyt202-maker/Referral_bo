// Rolga asoslangan kirish nazorati
function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Sizda bu bo\'limga kirish huquqi yo\'q' });
    }
    next();
  };
}

module.exports = { requireRole };
