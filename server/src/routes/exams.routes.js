const router = require('express').Router();
const ctrl = require('../controllers/exams.controller');
const { authRequired } = require('../middleware/auth');
const { requireRole } = require('../middleware/rbac');
const { checkStudentAccess } = require('../middleware/ownership');

router.use(authRequired);

router.post('/', requireRole('teacher', 'admin'), ctrl.create);
router.get('/group/:groupId', requireRole('teacher', 'admin'), ctrl.byGroup);
router.post('/:examId/result', requireRole('teacher', 'admin'), ctrl.saveResult);
router.get('/:examId/results', requireRole('teacher', 'admin'), ctrl.resultsByExam);
router.get('/student/:studentId', requireRole('admin', 'teacher', 'parent', 'student'), checkStudentAccess, ctrl.resultsByStudent);

module.exports = router;
