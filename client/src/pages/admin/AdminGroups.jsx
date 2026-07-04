import React, { useEffect, useState } from 'react';
import api from '../../services/api';

export default function AdminGroups() {
  const [groups, setGroups] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [form, setForm] = useState({ name: '', subject_id: '', teacher_id: '' });

  async function load() {
    const [g, s, t] = await Promise.all([
      api.get('/groups'),
      api.get('/groups/subjects/all'),
      api.get('/admin/users', { params: { role: 'teacher' } })
    ]);
    setGroups(g.data);
    setSubjects(s.data);
    setTeachers(t.data);
  }

  useEffect(() => { load(); }, []);

  async function handleCreate(e) {
    e.preventDefault();
    await api.post('/groups', form);
    setForm({ name: '', subject_id: '', teacher_id: '' });
    load();
  }

  async function handleDelete(id) {
    if (!confirm('Guruh o\'chirilsinmi?')) return;
    await api.delete(`/groups/${id}`);
    load();
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Guruhlar</h1>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card p-5">
          <div className="text-gray-300 mb-3">Yangi guruh</div>
          <form onSubmit={handleCreate} className="space-y-3">
            <input className="input-neon" placeholder="Guruh nomi" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            <select className="input-neon" value={form.subject_id} onChange={(e) => setForm({ ...form, subject_id: e.target.value })}>
              <option value="">Fan tanlang</option>
              {subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
            <select className="input-neon" value={form.teacher_id} onChange={(e) => setForm({ ...form, teacher_id: e.target.value })}>
              <option value="">O'qituvchi tanlang</option>
              {teachers.map((t) => <option key={t.id} value={t.id}>{t.full_name}</option>)}
            </select>
            <button className="btn-primary w-full" type="submit">Yaratish</button>
          </form>
        </div>

        <div className="card p-5">
          <div className="text-gray-300 mb-3">Guruhlar ({groups.length})</div>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {groups.map((g) => (
              <div key={g.id} className="flex items-center justify-between border-b border-border/50 py-2 text-sm">
                <div>
                  <div className="text-white">{g.name}</div>
                  <div className="text-gray-500 text-xs">{g.subject_name || '—'} · {g.teacher_name || 'ustoz biriktirilmagan'}</div>
                </div>
                <button onClick={() => handleDelete(g.id)} className="text-red-400 text-xs">O'chirish</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
