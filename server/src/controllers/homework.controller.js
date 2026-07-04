const homeworkModel = require('../models/homework.model');

async function create(req, res) {
  const { group_id, title, description, due_date } = req.body;
  const id = await homeworkModel.createHomework({ group_id, title, description, due_date, created_by: req.user.id });
  res.json({ success: true, id });
}

async function byGroup(req, res) {
  res.json(await homeworkModel.byGroup(req.params.groupId));
}

async function byStudent(req, res) {
  res.json(await homeworkModel.byStudent(req.params.studentId));
}

async function grade(req, res) {
  const { status, grade, teacher_comment } = req.body;
  await homeworkModel.updateSubmission(req.params.submissionId, { status, grade, teacher_comment });
  res.json({ success: true });
}

module.exports = { create, byGroup, byStudent, grade };
