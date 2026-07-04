import React, { useEffect, useState } from 'react';
import api from '../../services/api';

export default function TeacherStudents() {
  const [students, setStudents] = useState([]);
  const [pointsModal, setPointsModal] = useState(null);
  const [pointsForm, setPointsForm] = useState({ points: '', reason: '' });

  async function load() {
    const res = await api.get('/students/mine');
    setStudents(res.data);
  }

  useEffect(() => { load(); }, []);

  async function submitPoints(e) {
    e.preventDefault();
    await api.post(`/students/${pointsModal}/points`, {
      points: Number(pointsForm.points),
      reason: pointsForm.reason
    });
    setPointsModal(null);
    setPointsForm({ points: '', reason: '' });
    load();
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Mening o'quvchilarim</h1>

      <div className="card p-5 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-gray-400 text-left border-b border-border">
              <th className="py-2 pr-4">F.I.Sh</th>
              <th className="py-2 pr-4">Guruh</th>
              <th className="py-2 pr-4">Ball</th>
              <th className="py-2 pr-4"></th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id} className="border-b border-border/40">
                <td className="py-2 pr-4 text-white">{s.full_name}</td>
                <td className="py-2 pr-4 text-gray-400">{s.group_name}</td>
                <td className="py-2 pr-4 text-neon">{s.rating_points}</td>
                <td className="py-2 pr-4">
                  <button onClick={() => setPointsModal(s.id)} className="text-neonBlue text-xs">Ball berish</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {pointsModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">
          <form onSubmit={submitPoints} className="card p-6 w-full max-w-sm space-y-3">
            <div className="text-white font-semibold">Ball qo'shish</div>
            <input className="input-neon" type="number" placeholder="Ball (masalan: 5 yoki -3)" value={pointsForm.points} onChange={(e) => setPointsForm({ ...pointsForm, points: e.target.value })} required />
            <input className="input-neon" placeholder="Sabab" value={pointsForm.reason} onChange={(e) => setPointsForm({ ...pointsForm, reason: e.target.value })} />
            <div className="flex gap-2">
              <button type="button" onClick={() => setPointsModal(null)} className="flex-1 border border-border rounded-full py-2 text-gray-300">Bekor qilish</button>
              <button type="submit" className="btn-primary flex-1">Saqlash</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
