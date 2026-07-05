import React, { useEffect, useState } from 'react';
import api from '../../services/api';

export default function AdminStudents() {
  const [students, setStudents] = useState([]);
  const [groups, setGroups] = useState([]);
  const [editing, setEditing] = useState(null);
  const [draft, setDraft] = useState({});
  const [search, setSearch] = useState('');

  async function load() {
    const [s, g] = await Promise.all([api.get('/students'), api.get('/groups')]);
    setStudents(s.data);
    setGroups(g.data);
  }

  useEffect(() => { load(); }, []);

  const filtered = students.filter((s) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      s.full_name?.toLowerCase().includes(q) ||
      s.login?.toLowerCase().includes(q) ||
      s.phone?.toLowerCase().includes(q) ||
      s.group_name?.toLowerCase().includes(q)
    );
  });

  function startEdit(s) {
    setEditing(s.id);
    setDraft({
      group_id: s.group_id || '',
      monthly_fee: s.monthly_fee,
      payment_due_day: s.payment_due_day
    });
  }

  async function handleSave(id) {
    await api.put(`/students/${id}`, draft);
    setEditing(null);
    load();
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">O'quvchilar</h1>

      <input
        className="input-neon"
        placeholder="🔍 Ism, login, telefon yoki guruh bo'yicha qidirish..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* MOBIL: card ko'rinishi */}
      <div className="md:hidden space-y-3">
        {filtered.map((s) => (
          <div key={s.id} className="card p-4 space-y-3">
            <div>
              <div className="text-white font-semibold">{s.full_name}</div>
              <div className="text-gray-500 text-xs">{s.login}</div>
            </div>

            {editing === s.id ? (
              <div className="space-y-2">
                <div>
                  <label className="text-gray-500 text-xs block mb-1">Guruh</label>
                  <select
                    value={draft.group_id}
                    onChange={(e) => setDraft({ ...draft, group_id: e.target.value })}
                    className="input-neon"
                  >
                    <option value="">—</option>
                    {groups.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-gray-500 text-xs block mb-1">Oylik to'lov (so'm)</label>
                  <input
                    type="number"
                    value={draft.monthly_fee}
                    onChange={(e) => setDraft({ ...draft, monthly_fee: e.target.value })}
                    className="input-neon"
                  />
                </div>
                <div>
                  <label className="text-gray-500 text-xs block mb-1">To'lov kuni (1-31)</label>
                  <input
                    type="number"
                    min="1"
                    max="31"
                    value={draft.payment_due_day}
                    onChange={(e) => setDraft({ ...draft, payment_due_day: e.target.value })}
                    className="input-neon"
                  />
                </div>
                <div className="flex gap-2 pt-1">
                  <button onClick={() => setEditing(null)} className="flex-1 border border-border rounded-full py-2 text-gray-300 text-sm">Bekor qilish</button>
                  <button onClick={() => handleSave(s.id)} className="btn-primary flex-1 !py-2 text-sm">Saqlash</button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <div className="text-gray-500 text-xs">Guruh</div>
                  <div className="text-white">{s.group_name || '—'}</div>
                </div>
                <div>
                  <div className="text-gray-500 text-xs">Ball</div>
                  <div className="text-neon">{s.rating_points}</div>
                </div>
                <div>
                  <div className="text-gray-500 text-xs">Oylik to'lov</div>
                  <div className="text-white">{Number(s.monthly_fee).toLocaleString()} so'm</div>
                </div>
                <div>
                  <div className="text-gray-500 text-xs">To'lov kuni</div>
                  <div className="text-white">{s.payment_due_day}</div>
                </div>
                <button onClick={() => startEdit(s)} className="col-span-2 text-neonBlue text-xs text-left mt-1">✏️ Tahrirlash</button>
              </div>
            )}
          </div>
        ))}
        {!filtered.length && (
          <div className="text-gray-500 text-sm">
            {search ? 'Qidiruv bo\'yicha hech narsa topilmadi' : 'Hozircha o\'quvchi yo\'q'}
          </div>
        )}
      </div>

      {/* DESKTOP: jadval ko'rinishi */}
      <div className="card p-5 overflow-x-auto hidden md:block">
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
            {filtered.map((s) => (
              <tr key={s.id} className="border-b border-border/40">
                <td className="py-2 pr-4 text-white">{s.full_name}</td>
                <td className="py-2 pr-4 text-gray-400">{s.login}</td>
                <td className="py-2 pr-4">
                  {editing === s.id ? (
                    <select
                      value={draft.group_id}
                      onChange={(e) => setDraft({ ...draft, group_id: e.target.value })}
                      className="input-neon !py-1"
                    >
                      <option value="">—</option>
                      {groups.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
                    </select>
                  ) : (s.group_name || '—')}
                </td>
                <td className="py-2 pr-4">
                  {editing === s.id ? (
                    <input
                      type="number"
                      value={draft.monthly_fee}
                      onChange={(e) => setDraft({ ...draft, monthly_fee: e.target.value })}
                      className="input-neon !py-1 w-24"
                    />
                  ) : `${Number(s.monthly_fee).toLocaleString()} so'm`}
                </td>
                <td className="py-2 pr-4">
                  {editing === s.id ? (
                    <input
                      type="number"
                      value={draft.payment_due_day}
                      onChange={(e) => setDraft({ ...draft, payment_due_day: e.target.value })}
                      className="input-neon !py-1 w-16"
                    />
                  ) : s.payment_due_day}
                </td>
                <td className="py-2 pr-4 text-neon">{s.rating_points}</td>
                <td className="py-2 pr-4">
                  {editing === s.id ? (
                    <div className="flex gap-2">
                      <button onClick={() => handleSave(s.id)} className="text-neon text-xs">Saqlash</button>
                      <button onClick={() => setEditing(null)} className="text-gray-400 text-xs">Bekor</button>
                    </div>
                  ) : (
                    <button onClick={() => startEdit(s)} className="text-neonBlue text-xs">Tahrirlash</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!filtered.length && (
          <div className="text-gray-500 text-sm mt-2">
            {search ? 'Qidiruv bo\'yicha hech narsa topilmadi' : 'Hozircha o\'quvchi yo\'q'}
          </div>
        )}
      </div>
    </div>
  );
}
