const miscModel = require('../models/misc.model');
const studentModel = require('../models/student.model');

// Announcements
async function createAnnouncement(req, res) {
  const { title, content, target_role } = req.body;
  const id = await miscModel.createAnnouncement({ title, content, target_role, created_by: req.user.id });
  res.json({ success: true, id });
}

async function listAnnouncements(req, res) {
  res.json(await miscModel.listAnnouncements(req.user.role));
}

// Teacher comments
async function addComment(req, res) {
  const { student_id, comment } = req.body;
  await miscModel.addComment({ student_id, teacher_id: req.user.id, comment });
  res.json({ success: true });
}

async function commentsByStudent(req, res) {
  res.json(await miscModel.commentsByStudent(req.params.studentId));
}

// Leads CRM
async function createLead(req, res) {
  const id = await miscModel.createLead(req.body);
  res.json({ success: true, id });
}

async function listLeads(req, res) {
  res.json(await miscModel.listLeads());
}

async function updateLeadStatus(req, res) {
  await miscModel.updateLeadStatus(req.params.id, req.body.status);
  res.json({ success: true });
}

// Materials
async function addMaterial(req, res) {
  const { group_id, title, file_url } = req.body;
  const id = await miscModel.addMaterial({ group_id, title, file_url, uploaded_by: req.user.id });
  res.json({ success: true, id });
}

async function materialsByGroup(req, res) {
  res.json(await miscModel.materialsByGroup(req.params.groupId));
}

// Notifications
async function listNotifications(req, res) {
  res.json(await miscModel.listNotifications(req.user.id));
}

async function markNotificationRead(req, res) {
  await miscModel.markNotificationRead(req.params.id);
  res.json({ success: true });
}

// Leaderboard
async function leaderboard(req, res) {
  const { group_id } = req.query;
  res.json(await studentModel.leaderboard(group_id || null));
}

// Parent - children
async function myChildren(req, res) {
  res.json(await miscModel.childrenOfParent(req.user.id));
}

module.exports = {
  createAnnouncement, listAnnouncements,
  addComment, commentsByStudent,
  createLead, listLeads, updateLeadStatus,
  addMaterial, materialsByGroup,
  listNotifications, markNotificationRead,
  leaderboard, myChildren
};
