import React, { useEffect, useState } from 'react';
import api from '../../services/api';

export default function ParentDashboard() {
  const [children, setChildren] = useState([]);
  const [selected, setSelected] = useState(null);
  const [overview, setOverview] = useState(null);

  useEffect(() => {
    api.get('/misc/my-children').then((res) => {
      setChildren(res.data);
      if (res.data.length) setSelected(res.data[0].id);
    });
  }, []);

  useEffect(() => {
    if (!selected) return;
    api.get(`/students/${selected}/overview`).then((res) => setOverview(res.data));
  }, [selected]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Farzandim</h1>

      {children.length > 1 && (
        <select className="input-neon w-auto" value={selected || ''} onChange={(e) => setSelected(e.target.value)}>
          {children.map((c) => <option key={c.id} value={c.id}>{c.full_name}</option>)}
        </select>
      )}

      {!children.length && <div className="text-gray-400">Sizga hali farzand biriktirilmagan.</div>}

      {overview && (
        <div className="grid md:grid-cols-3 gap-4">
          <div className="card p-5">
            <div className="text-gray-400 text-sm">Umumiy davomat</div>
            <div className="text-2xl font-bold text-neon">{overview.attendancePct}%</div>
          </div>
          <div className="card p-5">
            <div className="text-gray-400 text-sm">Reyting balli</div>
            <div className="text-2xl font-bold text-neon">
              {overview.points.reduce((sum, p) => sum + p.points, 0)}
            </div>
          </div>
          <div className="card p-5">
            <div className="text-gray-400 text-sm">To'lov holati</div>
            <div className="text-lg font-bold">
              {overview.payments[0]?.status === 'paid'
                ? <span className="text-neon">To'langan</span>
                : <span className="text-yellow-400">{overview.payments[0]?.status || '—'}</span>}
            </div>
          </div>

          <div className="card p-5 md:col-span-3">
            <div className="text-gray-300 mb-3">Uy vazifalari</div>
            <div className="space-y-2">
              {overview.homework.map((h) => (
                <div key={h.submission_id} className="flex justify-between text-sm border-b border-border/40 py-2">
                  <span className="text-white">{h.title}</span>
                  <span className={h.status === 'checked' ? 'text-neon' : 'text-gray-400'}>{h.status}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-5 md:col-span-3">
            <div className="text-gray-300 mb-3">Ustoz izohlari</div>
            <div className="space-y-2">
              {overview.comments.map((c) => (
                <div key={c.id} className="text-sm border-b border-border/40 py-2">
                  <span className="text-gray-500">{c.teacher_name}: </span>
                  <span className="text-white">{c.comment}</span>
                </div>
              ))}
              {!overview.comments.length && <div className="text-gray-500 text-sm">Izohlar yo'q</div>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
