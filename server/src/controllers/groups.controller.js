const groupModel = require('../models/group.model');
const studentModel = require('../models/student.model');

async function listAll(req, res) {
  res.json(await groupModel.listAll());
}

async function listMine(req, res) {
  res.json(await groupModel.listByTeacher(req.user.id));
}

async function create(req, res) {
  const { name, subject_id, teacher_id } = req.body;
  const id = await groupModel.createGroup({ name, subject_id, teacher_id });
  res.json({ success: true, id });
}

async function update(req, res) {
  await groupModel.updateGroup(req.params.id, req.body);
  res.json({ success: true });
}

async function remove(req, res) {
  await groupModel.deleteGroup(req.params.id);
  res.json({ success: true });
}

async function students(req, res) {
  res.json(await studentModel.listByGroup(req.params.id));
}

async function subjects(req, res) {
  res.json(await groupModel.listSubjects());
}

async function createSubject(req, res) {
  const id = await groupModel.createSubject(req.body.name);
  res.json({ success: true, id });
}

async function assignTeacherSubject(req, res) {
  const { teacher_id, subject_id } = req.body;
  await groupModel.assignTeacherSubject(teacher_id, subject_id);
  res.json({ success: true });
}

module.exports = { listAll, listMine, create, update, remove, students, subjects, createSubject, assignTeacherSubject };
