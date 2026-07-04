const examModel = require('../models/exam.model');

async function create(req, res) {
  const { group_id, title, exam_date, max_score } = req.body;
  const id = await examModel.createExam({ group_id, title, exam_date, max_score });
  res.json({ success: true, id });
}

async function byGroup(req, res) {
  res.json(await examModel.byGroup(req.params.groupId));
}

async function saveResult(req, res) {
  const { student_id, score } = req.body;
  await examModel.saveResult(req.params.examId, student_id, score);
  res.json({ success: true });
}

async function resultsByExam(req, res) {
  res.json(await examModel.resultsByExam(req.params.examId));
}

async function resultsByStudent(req, res) {
  res.json(await examModel.resultsByStudent(req.params.studentId));
}

module.exports = { create, byGroup, saveResult, resultsByExam, resultsByStudent };
