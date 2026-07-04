const router = require('express').Router();
const ctrl = require('../controllers/adminUsers.controller');
const { authRequired } = require('../middleware/auth');
const { requireRole } = require('../middleware/rbac');

router.use(authRequired, requireRole('admin'));

router.post('/', ctrl.createUser);
router.get('/', ctrl.listUsers);
router.put('/:id', ctrl.updateUser);
router.delete('/:id', ctrl.deleteUser);
router.post('/:id/reset-password', ctrl.resetPassword);
router.post('/link-parent', ctrl.linkParent);

module.exports = router;
