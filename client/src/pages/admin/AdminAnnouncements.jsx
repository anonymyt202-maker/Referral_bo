import React, { useEffect, useState } from 'react';
import api from '../../services/api';

export default function AdminAnnouncements() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({ title: '', content: '', target_role: 'all' });

  async function load() {
    const res = await api.get('/misc/announcements');
    setList(res.data);
  }

  useEffect(() => { load(); }, []);

  async function handleCreate(e) {
    e.preventDefault();
    await api.post('/misc/announcements', form);
    setForm({ title: '', content: '', target_role: 'all' });
    load();
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">E'lonlar</h1>

      <form onSubmit={handleCreate} className="card p-5 space-y-3">
        <input className="input-neon" placeholder="Sarlavha" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
        <textarea className="input-neon" rows={3} placeholder="Matn" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} required />
        <select className="input-neon" value={form.target_role} onChange={(e) => setForm({ ...form, target_role: e.target.value })}>
          <option value="all">Hammaga</option>
          <option value="teacher">Ustozlarga</option>
          <option value="parent">Ota-onalarga</option>
          <option value="student">O'quvchilarga</option>
        </select>
        <button className="btn-primary" type="submit">Yuborish</button>
      </form>

      <div className="space-y-3">
        {list.map((a) => (
          <div key={a.id} className="card p-4">
            <div className="text-white font-semibold">{a.title}</div>
            <div className="text-gray-400 text-sm mt-1">{a.content}</div>
            <div className="text-gray-600 text-xs mt-2">{a.target_role} · {new Date(a.created_at).toLocaleDateString()}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
