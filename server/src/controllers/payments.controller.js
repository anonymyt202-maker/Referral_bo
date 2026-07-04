const paymentModel = require('../models/payment.model');
const miscModel = require('../models/misc.model');

async function create(req, res) {
  const { student_id, amount, month, due_date } = req.body;
  const id = await paymentModel.createPayment({ student_id, amount, month, due_date });
  res.json({ success: true, id });
}

async function markPaid(req, res) {
  await paymentModel.markPaid(req.params.id);
  res.json({ success: true });
}

async function listAll(req, res) {
  const { status } = req.query;
  res.json(await paymentModel.listAll({ status }));
}

async function byStudent(req, res) {
  res.json(await paymentModel.byStudent(req.params.studentId));
}

module.exports = { create, markPaid, listAll, byStudent };
