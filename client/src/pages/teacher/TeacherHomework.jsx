import React, { useEffect, useState } from 'react';
import api from '../../services/api';

export default function TeacherHomework() {
  const [groups, setGroups] = useState([]);
  const [groupId, setGroupId] = useState('');
  const [list, setList] = useState([]);
  const [form, setForm] = useState({ title: '', description: '', due_date: '' });

  useEffect(() => {
    api.get('/groups/mine').then((res) => {
      setGroups(res.data);
      if (res.data.length) setGroupId(res.data[0].id);
    });
  }, []);

  async function load() {
    if (!groupId) return;
    const res = await api.get(`/homework/group/${groupId}`);
    setList(res.data);
  }

  useEffect(() => { load(); }, [groupId]);

  async function handleCreate(e) {
    e.preventDefault();
    await api.post('/homework', { ...form, group_id: Number(groupId) });
    setForm({ title: '', description: '', due_date: '' });
    load();
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Uy vazifalari</h1>

      <select className="input-neon w-auto" value={groupId} onChange={(e) => setGroupId(e.target.value)}>
        {groups.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
      </select>

      <form onSubmit={handleCreate} className="card p-5 grid md:grid-cols-4 gap-3">
        <input className="input-neon md:col-span-2" placeholder="Sarlavha" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
        <input type="date" className="input-neon" value={form.due_date} onChange={(e) => setForm({ ...form, due_date: e.target.value })} required />
        <button className="btn-primary" type="submit">Berish</button>
        <textarea className="input-neon md:col-span-4" rows={2} placeholder="Tavsif" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
      </form>

      <div className="space-y-3">
        {list.map((h) => (
          <div key={h.id} className="card p-4">
            <div className="text-white font-semibold">{h.title}</div>
            <div className="text-gray-400 text-sm">{h.description}</div>
            <div className="text-gray-600 text-xs mt-1">Muddat: {h.due_date?.slice(0, 10)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
