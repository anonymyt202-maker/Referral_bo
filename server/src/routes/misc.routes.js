const router = require('express').Router();
const ctrl = require('../controllers/misc.controller');
const { authRequired } = require('../middleware/auth');
const { requireRole } = require('../middleware/rbac');
const { checkStudentAccess } = require('../middleware/ownership');

router.use(authRequired);

// Announcements
router.post('/announcements', requireRole('admin'), ctrl.createAnnouncement);
router.get('/announcements', ctrl.listAnnouncements); // hamma o'z roliga mosini ko'radi

// Teacher comments
router.post('/comments', requireRole('teacher'), ctrl.addComment);
router.get('/comments/:studentId', requireRole('admin', 'teacher', 'parent', 'student'), checkStudentAccess, ctrl.commentsByStudent);

// Lead CRM
router.post('/leads', requireRole('admin'), ctrl.createLead);
router.get('/leads', requireRole('admin'), ctrl.listLeads);
router.put('/leads/:id/status', requireRole('admin'), ctrl.updateLeadStatus);

// Materials
router.post('/materials', requireRole('teacher', 'admin'), ctrl.addMaterial);
router.get('/materials/:groupId', ctrl.materialsByGroup);

// Notifications
router.get('/notifications', ctrl.listNotifications);
router.put('/notifications/:id/read', ctrl.markNotificationRead);

// Leaderboard - hammaga ochiq (o'z roliga qarab frontendda cheklanadi)
router.get('/leaderboard', ctrl.leaderboard);

// Parent children
router.get('/my-children', requireRole('parent'), ctrl.myChildren);

module.exports = router;
