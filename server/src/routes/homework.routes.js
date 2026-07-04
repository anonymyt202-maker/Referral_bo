const router = require('express').Router();
const ctrl = require('../controllers/homework.controller');
const { authRequired } = require('../middleware/auth');
const { requireRole } = require('../middleware/rbac');
const { checkStudentAccess } = require('../middleware/ownership');

router.use(authRequired);

router.post('/', requireRole('teacher', 'admin'), ctrl.create);
router.get('/group/:groupId', requireRole('teacher', 'admin'), ctrl.byGroup);
router.get('/student/:studentId', requireRole('admin', 'teacher', 'parent', 'student'), checkStudentAccess, ctrl.byStudent);
router.put('/submission/:submissionId', requireRole('teacher', 'admin'), ctrl.grade);

module.exports = router;
