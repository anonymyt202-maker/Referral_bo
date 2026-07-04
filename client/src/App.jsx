import React, { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import RoleRoute from './routes/RoleRoute.jsx';
import Layout from './components/Layout.jsx';

import Login from './pages/auth/Login.jsx';

import AdminDashboard from './pages/admin/AdminDashboard.jsx';
import AdminUsers from './pages/admin/AdminUsers.jsx';
import AdminStudents from './pages/admin/AdminStudents.jsx';
import AdminGroups from './pages/admin/AdminGroups.jsx';
import AdminPayments from './pages/admin/AdminPayments.jsx';
import AdminLeads from './pages/admin/AdminLeads.jsx';
import AdminAnnouncements from './pages/admin/AdminAnnouncements.jsx';

import TeacherStudents from './pages/teacher/TeacherStudents.jsx';
import TeacherAttendance from './pages/teacher/TeacherAttendance.jsx';
import TeacherHomework from './pages/teacher/TeacherHomework.jsx';

import ParentDashboard from './pages/parent/ParentDashboard.jsx';
import StudentDashboard from './pages/student/StudentDashboard.jsx';

import Leaderboard from './pages/shared/Leaderboard.jsx';
import AnnouncementsView from './pages/shared/AnnouncementsView.jsx';

const ADMIN_LINKS = [
  { to: '/admin', label: 'Bosh sahifa', icon: '🏠', end: true },
  { to: '/admin/leads', label: 'Lead CRM', icon: '📋' },
  { to: '/admin/students', label: "O'quvchilar", icon: '🎓' },
  { to: '/admin/groups', label: 'Guruhlar', icon: '👥' },
  { to: '/admin/users', label: 'Foydalanuvchilar', icon: '🔑' },
  { to: '/admin/payments', label: "To'lovlar", icon: '💳' },
  { to: '/admin/announcements', label: "E'lonlar", icon: '📢' },
  { to: '/admin/leaderboard', label: 'Reyting', icon: '🏆' }
];

const TEACHER_LINKS = [
  { to: '/teacher', label: "O'quvchilarim", icon: '🎓', end: true },
  { to: '/teacher/attendance', label: 'Davomat', icon: '📅' },
  { to: '/teacher/homework', label: 'Uy vazifa', icon: '📝' },
  { to: '/teacher/announcements', label: "E'lonlar", icon: '📢' }
];

const PARENT_LINKS = [
  { to: '/parent', label: 'Farzandim', icon: '👨‍👩‍👧', end: true },
  { to: '/parent/leaderboard', label: 'Reyting', icon: '🏆' },
  { to: '/parent/announcements', label: "E'lonlar", icon: '📢' }
];

const STUDENT_LINKS = [
  { to: '/student', label: 'Bosh sahifa', icon: '🏠', end: true },
  { to: '/student/leaderboard', label: 'Reyting', icon: '🏆' },
  { to: '/student/announcements', label: "E'lonlar", icon: '📢' }
];

export default function App() {
  useEffect(() => {
    // Telegram WebApp ichida ochilsa - kengaytirish va ready qilish
    const tg = window.Telegram?.WebApp;
    if (tg) {
      tg.ready();
      tg.expand();
    }
  }, []);

  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      {/* ADMIN */}
      <Route path="/admin" element={<RoleRoute allowed={['admin']}><Layout links={ADMIN_LINKS}><AdminDashboard /></Layout></RoleRoute>} />
      <Route path="/admin/leads" element={<RoleRoute allowed={['admin']}><Layout links={ADMIN_LINKS}><AdminLeads /></Layout></RoleRoute>} />
      <Route path="/admin/students" element={<RoleRoute allowed={['admin']}><Layout links={ADMIN_LINKS}><AdminStudents /></Layout></RoleRoute>} />
      <Route path="/admin/groups" element={<RoleRoute allowed={['admin']}><Layout links={ADMIN_LINKS}><AdminGroups /></Layout></RoleRoute>} />
      <Route path="/admin/users" element={<RoleRoute allowed={['admin']}><Layout links={ADMIN_LINKS}><AdminUsers /></Layout></RoleRoute>} />
      <Route path="/admin/payments" element={<RoleRoute allowed={['admin']}><Layout links={ADMIN_LINKS}><AdminPayments /></Layout></RoleRoute>} />
      <Route path="/admin/announcements" element={<RoleRoute allowed={['admin']}><Layout links={ADMIN_LINKS}><AdminAnnouncements /></Layout></RoleRoute>} />
      <Route path="/admin/leaderboard" element={<RoleRoute allowed={['admin']}><Layout links={ADMIN_LINKS}><Leaderboard /></Layout></RoleRoute>} />

      {/* TEACHER */}
      <Route path="/teacher" element={<RoleRoute allowed={['teacher']}><Layout links={TEACHER_LINKS}><TeacherStudents /></Layout></RoleRoute>} />
      <Route path="/teacher/attendance" element={<RoleRoute allowed={['teacher']}><Layout links={TEACHER_LINKS}><TeacherAttendance /></Layout></RoleRoute>} />
      <Route path="/teacher/homework" element={<RoleRoute allowed={['teacher']}><Layout links={TEACHER_LINKS}><TeacherHomework /></Layout></RoleRoute>} />
      <Route path="/teacher/announcements" element={<RoleRoute allowed={['teacher']}><Layout links={TEACHER_LINKS}><AnnouncementsView /></Layout></RoleRoute>} />

      {/* PARENT */}
      <Route path="/parent" element={<RoleRoute allowed={['parent']}><Layout links={PARENT_LINKS}><ParentDashboard /></Layout></RoleRoute>} />
      <Route path="/parent/leaderboard" element={<RoleRoute allowed={['parent']}><Layout links={PARENT_LINKS}><Leaderboard /></Layout></RoleRoute>} />
      <Route path="/parent/announcements" element={<RoleRoute allowed={['parent']}><Layout links={PARENT_LINKS}><AnnouncementsView /></Layout></RoleRoute>} />

      {/* STUDENT */}
      <Route path="/student" element={<RoleRoute allowed={['student']}><Layout links={STUDENT_LINKS}><StudentDashboard /></Layout></RoleRoute>} />
      <Route path="/student/leaderboard" element={<RoleRoute allowed={['student']}><Layout links={STUDENT_LINKS}><Leaderboard /></Layout></RoleRoute>} />
      <Route path="/student/announcements" element={<RoleRoute allowed={['student']}><Layout links={STUDENT_LINKS}><AnnouncementsView /></Layout></RoleRoute>} />

      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
