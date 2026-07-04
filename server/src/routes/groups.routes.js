const router = require('express').Router();
const ctrl = require('../controllers/groups.controller');
const { authRequired } = require('../middleware/auth');
const { requireRole } = require('../middleware/rbac');

router.use(authRequired);

router.get('/', requireRole('admin'), ctrl.listAll);
router.get('/mine', requireRole('teacher'), ctrl.listMine);
router.post('/', requireRole('admin'), ctrl.create);
router.put('/:id', requireRole('admin'), ctrl.update);
router.delete('/:id', requireRole('admin'), ctrl.remove);
router.get('/:id/students', requireRole('admin', 'teacher'), ctrl.students);

router.get('/subjects/all', requireRole('admin', 'teacher'), ctrl.subjects);
router.post('/subjects', requireRole('admin'), ctrl.createSubject);
router.post('/teacher-subject', requireRole('admin'), ctrl.assignTeacherSubject);

module.exports = router;
