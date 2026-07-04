const router = require('express').Router();
const ctrl = require('../controllers/payments.controller');
const { authRequired } = require('../middleware/auth');
const { requireRole } = require('../middleware/rbac');
const { checkStudentAccess } = require('../middleware/ownership');

router.use(authRequired);

router.post('/', requireRole('admin'), ctrl.create);
router.post('/:id/mark-paid', requireRole('admin'), ctrl.markPaid);
router.get('/', requireRole('admin'), ctrl.listAll);
router.get('/student/:studentId', requireRole('admin', 'parent', 'student'), checkStudentAccess, ctrl.byStudent);

module.exports = router;
