const router = require('express').Router();
const ctrl = require('../controllers/attendance.controller');
const { authRequired } = require('../middleware/auth');
const { requireRole } = require('../middleware/rbac');
const { checkStudentAccess } = require('../middleware/ownership');

router.use(authRequired);

router.post('/', requireRole('teacher', 'admin'), ctrl.mark);
router.post('/bulk', requireRole('teacher', 'admin'), ctrl.bulkMark);
router.get('/group', requireRole('teacher', 'admin'), ctrl.byGroupAndDate);
router.get('/student/:studentId', requireRole('admin', 'teacher', 'parent', 'student'), checkStudentAccess, ctrl.byStudent);

module.exports = router;
