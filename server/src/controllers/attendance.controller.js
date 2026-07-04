const attendanceModel = require('../models/attendance.model');

async function mark(req, res) {
  const { student_id, group_id, date, status } = req.body;
  await attendanceModel.markAttendance({ student_id, group_id, date, status, marked_by: req.user.id });
  res.json({ success: true });
}

async function bulkMark(req, res) {
  const { records } = req.body; // [{student_id, group_id, date, status}]
  await attendanceModel.bulkMark(records, req.user.id);
  res.json({ success: true });
}

async function byGroupAndDate(req, res) {
  const { group_id, date } = req.query;
  res.json(await attendanceModel.byGroupAndDate(group_id, date));
}

async function byStudent(req, res) {
  const { from, to } = req.query;
  res.json(await attendanceModel.byStudent(req.params.studentId, from, to));
}

module.exports = { mark, bulkMark, byGroupAndDate, byStudent };
