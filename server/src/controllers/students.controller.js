const studentModel = require('../models/student.model');
const attendanceModel = require('../models/attendance.model');
const homeworkModel = require('../models/homework.model');
const paymentModel = require('../models/payment.model');
const examModel = require('../models/exam.model');
const miscModel = require('../models/misc.model');

async function listAll(req, res) {
  const students = await studentModel.listAll();
  res.json(students);
}

async function listMine(req, res) {
  // teacher -> o'ziga biriktirilgan o'quvchilar
  const students = await studentModel.listByTeacher(req.user.id);
  res.json(students);
}

async function myProfile(req, res) {
  // student -> o'z profili (user_id orqali)
  const student = await studentModel.findByUserId(req.user.id);
  if (!student) return res.status(404).json({ error: 'O\'quvchi profili topilmadi' });
  res.json(student);
}

async function getById(req, res) {
  const student = await studentModel.findById(req.params.id);
  if (!student) return res.status(404).json({ error: 'O\'quvchi topilmadi' });
  res.json(student);
}

async function updateStudent(req, res) {
  await studentModel.updateStudent(req.params.id, req.body);
  res.json({ success: true });
}

async function addPoints(req, res) {
  const { points, reason } = req.body;
  await studentModel.addPoints(req.params.id, points, reason, req.user.id);
  res.json({ success: true });
}

// To'liq profil: davomat, ball, uy vazifa, to'lov, izohlar - ota-ona/o'quvchi uchun
async function fullOverview(req, res) {
  const studentId = req.params.id;
  const [attendancePct, points, homework, payments, comments, exams] = await Promise.all([
    attendanceModel.overallPercentage(studentId),
    studentModel.pointsHistory(studentId),
    homeworkModel.byStudent(studentId),
    paymentModel.byStudent(studentId),
    miscModel.commentsByStudent(studentId),
    examModel.resultsByStudent(studentId)
  ]);
  res.json({ attendancePct, points, homework, payments, comments, exams });
}

module.exports = { listAll, listMine, getById, updateStudent, addPoints, fullOverview, myProfile };
