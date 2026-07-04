import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import api from '../../services/api';

export default function StudentDashboard() {
  const { user } = useAuth();
  const [overview, setOverview] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/students/me')
      .then((profile) => api.get(`/students/${profile.data.id}/overview`))
      .then((res) => setOverview(res.data))
      .catch(() => setError('Ma\'lumotlarni yuklab bo\'lmadi'));
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">
        Xush kelibsiz, <span className="text-neon">{user?.full_name}</span>
      </h1>

      {error && <div className="text-red-400 text-sm">{error}</div>}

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

          <div className="card p-5 md:col-span-2">
            <div className="text-gray-300 mb-3">Uy vazifalari</div>
            <div className="space-y-2">
              {overview.homework.map((h) => (
                <div key={h.submission_id} className="flex justify-between text-sm border-b border-border/40 py-2">
                  <span className="text-white">{h.title}</span>
                  <span className={h.status === 'checked' ? 'text-neon' : 'text-gray-400'}>{h.status}</span>
                </div>
              ))}
              {!overview.homework.length && <div className="text-gray-500 text-sm">Uy vazifa yo'q</div>}
            </div>
          </div>

          <div className="card p-5">
            <div className="text-gray-300 mb-3">Imtihon natijalari</div>
            <div className="space-y-2">
              {overview.exams.map((e, i) => (
                <div key={i} className="flex justify-between text-sm border-b border-border/40 py-2">
                  <span className="text-white">{e.title}</span>
                  <span className="text-neon">{e.score}/{e.max_score}</span>
                </div>
              ))}
              {!overview.exams.length && <div className="text-gray-500 text-sm">Natija yo'q</div>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
