const express = require('express');
const cors = require('cors');
const path = require('path');

const authRoutes = require('./routes/auth.routes');
const adminUsersRoutes = require('./routes/adminUsers.routes');
const studentsRoutes = require('./routes/students.routes');
const groupsRoutes = require('./routes/groups.routes');
const attendanceRoutes = require('./routes/attendance.routes');
const paymentsRoutes = require('./routes/payments.routes');
const homeworkRoutes = require('./routes/homework.routes');
const examsRoutes = require('./routes/exams.routes');
const miscRoutes = require('./routes/misc.routes');
const reportsRoutes = require('./routes/reports.routes');

const app = express();

app.use(cors());
app.use(express.json());

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/admin/users', adminUsersRoutes);
app.use('/api/students', studentsRoutes);
app.use('/api/groups', groupsRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/payments', paymentsRoutes);
app.use('/api/homework', homeworkRoutes);
app.use('/api/exams', examsRoutes);
app.use('/api/misc', miscRoutes);
app.use('/api/reports', reportsRoutes);

app.get('/api/health', (req, res) => res.json({ status: 'ok', time: new Date().toISOString() }));

// Production: React build'ni serve qilish (bitta Railway service)
const clientDist = path.join(__dirname, '../../client/dist');
app.use(express.static(clientDist));
app.get('*', (req, res) => {
  if (req.path.startsWith('/api')) return res.status(404).json({ error: 'Endpoint topilmadi' });
  res.sendFile(path.join(clientDist, 'index.html'));
});

module.exports = app;
