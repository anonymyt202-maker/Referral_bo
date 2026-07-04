const router = require('express').Router();
const ctrl = require('../controllers/students.controller');
const { authRequired } = require('../middleware/auth');
const { requireRole } = require('../middleware/rbac');
const { checkStudentAccess } = require('../middleware/ownership');

router.use(authRequired);

router.get('/', requireRole('admin'), ctrl.listAll);
router.get('/mine', requireRole('teacher'), ctrl.listMine);
router.get('/me', requireRole('student'), ctrl.myProfile);
router.get('/:id', requireRole('admin', 'teacher', 'parent', 'student'), checkStudentAccess, ctrl.getById);
router.get('/:id/overview', requireRole('admin', 'teacher', 'parent', 'student'), checkStudentAccess, ctrl.fullOverview);
router.put('/:id', requireRole('admin'), ctrl.updateStudent);
router.post('/:id/points', requireRole('admin', 'teacher'), checkStudentAccess, ctrl.addPoints);

module.exports = router;
