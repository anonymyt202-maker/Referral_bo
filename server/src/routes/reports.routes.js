const router = require('express').Router();
const ctrl = require('../controllers/reports.controller');
const { authRequired } = require('../middleware/auth');
const { requireRole } = require('../middleware/rbac');

router.use(authRequired, requireRole('admin'));
router.get('/overview', ctrl.overview);

module.exports = router;
