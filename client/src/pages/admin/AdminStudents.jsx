import React, { useEffect, useState } from 'react';
import api from '../../services/api';

export default function AdminStudents() {
  const [students, setStudents] = useState([]);
  const [groups, setGroups] = useState([]);
  const [editing, setEditing] = useState(null);

  async function load() {
    const [s, g] = await Promise.all([api.get('/students'), api.get('/groups')]);
    setStudents(s.data);
    setGroups(g.data);
  }

  useEffect(() => { load(); }, []);

  async function handleSave(id, fields) {
    await api.put(`/students/${id}`, fields);
    setEditing(null);
    load();
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">O'quvchilar</h1>

      <div className="card p-5 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-gray-400 text-left border-b border-border">
              <th className="py-2 pr-4">F.I.Sh</th>
              <th className="py-2 pr-4">Login</th>
              <th className="py-2 pr-4">Guruh</th>
              <th className="py-2 pr-4">Oylik to'lov</th>
              <th className="py-2 pr-4">To'lov kuni</th>
              <th className="py-2 pr-4">Ball</th>
              <th className="py-2 pr-4"></th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id} className="border-b border-border/40">
                <td className="py-2 pr-4 text-white">{s.full_name}</td>
                <td className="py-2 pr-4 text-gray-400">{s.login}</td>
                <td className="py-2 pr-4">
                  {editing === s.id ? (
                    <select
                      defaultValue={s.group_id || ''}
                      onChange={(e) => (s._group_id = e.target.value)}
                      className="input-neon !py-1"
                    >
                      <option value="">—</option>
                      {groups.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
                    </select>
                  ) : (s.group_name || '—')}
                </td>
                <td className="py-2 pr-4">
                  {editing === s.id ? (
                    <input defaultValue={s.monthly_fee} onChange={(e) => (s._fee = e.target.value)} className="input-neon !py-1 w-24" />
                  ) : `${Number(s.monthly_fee).toLocaleString()} so'm`}
                </td>
                <td className="py-2 pr-4">
                  {editing === s.id ? (
                    <input defaultValue={s.payment_due_day} onChange={(e) => (s._day = e.target.value)} className="input-neon !py-1 w-16" />
                  ) : s.payment_due_day}
                </td>
                <td className="py-2 pr-4 text-neon">{s.rating_points}</td>
                <td className="py-2 pr-4">
                  {editing === s.id ? (
                    <button
                      onClick={() => handleSave(s.id, {
                        group_id: s._group_id ?? s.group_id,
                        monthly_fee: s._fee ?? s.monthly_fee,
                        payment_due_day: s._day ?? s.payment_due_day
                      })}
                      className="text-neon text-xs"
                    >Saqlash</button>
                  ) : (
                    <button onClick={() => setEditing(s.id)} className="text-neonBlue text-xs">Tahrirlash</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
