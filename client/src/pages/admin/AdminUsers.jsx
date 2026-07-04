import React, { useEffect, useState } from 'react';
import api from '../../services/api';

const ROLES = ['admin', 'teacher', 'parent', 'student'];

export default function AdminUsers() {
  const [role, setRole] = useState('student');
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ login: '', password: '', full_name: '', phone: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function load() {
    const res = await api.get('/admin/users', { params: { role } });
    setUsers(res.data);
  }

  useEffect(() => { load(); }, [role]);

  async function handleCreate(e) {
    e.preventDefault();
    setError(''); setSuccess('');
    try {
      await api.post('/admin/users', { role, ...form });
      setSuccess('Foydalanuvchi yaratildi');
      setForm({ login: '', password: '', full_name: '', phone: '' });
      load();
    } catch (err) {
      setError(err.response?.data?.error || 'Xatolik yuz berdi');
    }
  }

  async function handleDelete(id) {
    if (!confirm('Rostdan o\'chirilsinmi?')) return;
    await api.delete(`/admin/users/${id}`);
    load();
  }

  async function handleReset(id) {
    const pass = prompt('Yangi parolni kiriting:');
    if (!pass) return;
    await api.post(`/admin/users/${id}/reset-password`, { new_password: pass });
    alert('Parol yangilandi');
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Foydalanuvchilar</h1>

      <div className="flex gap-2 flex-wrap">
        {ROLES.map((r) => (
          <button
            key={r}
            onClick={() => setRole(r)}
            className={`px-4 py-2 rounded-full border ${role === r ? 'bg-neon text-black border-neon' : 'border-border text-gray-300'}`}
          >
            {r}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card p-5">
          <div className="text-gray-300 mb-3">Yangi {role} qo'shish</div>
          <form onSubmit={handleCreate} className="space-y-3">
            <input className="input-neon" placeholder="Login" value={form.login} onChange={(e) => setForm({ ...form, login: e.target.value })} required />
            <input className="input-neon" placeholder="Parol" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
            <input className="input-neon" placeholder="F.I.Sh" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} required />
            <input className="input-neon" placeholder="Telefon" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            {error && <div className="text-red-400 text-sm">{error}</div>}
            {success && <div className="text-neon text-sm">{success}</div>}
            <button className="btn-primary w-full" type="submit">Qo'shish</button>
          </form>
        </div>

        <div className="card p-5">
          <div className="text-gray-300 mb-3">{role} ro'yxati ({users.length})</div>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {users.map((u) => (
              <div key={u.id} className="flex items-center justify-between border-b border-border/50 py-2 text-sm">
                <div>
                  <div className="text-white">{u.full_name}</div>
                  <div className="text-gray-500 text-xs">{u.login} · {u.phone || '—'}</div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleReset(u.id)} className="text-neonBlue text-xs">Parol</button>
                  <button onClick={() => handleDelete(u.id)} className="text-red-400 text-xs">O'chirish</button>
                </div>
              </div>
            ))}
            {!users.length && <div className="text-gray-500 text-sm">Hozircha bo'sh</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
