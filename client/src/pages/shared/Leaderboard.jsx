import React, { useEffect, useState } from 'react';
import api from '../../services/api';

export default function Leaderboard() {
  const [list, setList] = useState([]);

  useEffect(() => {
    api.get('/misc/leaderboard').then((res) => setList(res.data));
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Reyting</h1>
      <div className="card p-5">
        <div className="space-y-2">
          {list.map((s, i) => (
            <div key={s.id} className="flex items-center justify-between border-b border-border/40 py-2">
              <div className="flex items-center gap-3">
                <span className={`w-6 text-center font-bold ${i < 3 ? 'text-neon' : 'text-gray-500'}`}>{i + 1}</span>
                <span className="text-white">{s.full_name}</span>
              </div>
              <span className="text-neon font-semibold">{s.rating_points} ball</span>
            </div>
          ))}
          {!list.length && <div className="text-gray-500 text-sm">Ma'lumot yo'q</div>}
        </div>
      </div>
    </div>
  );
}
