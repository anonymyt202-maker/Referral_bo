import React, { useEffect, useState } from 'react';
import api from '../../services/api';

export default function AnnouncementsView() {
  const [list, setList] = useState([]);

  useEffect(() => {
    api.get('/misc/announcements').then((res) => setList(res.data));
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">E'lonlar</h1>
      <div className="space-y-3">
        {list.map((a) => (
          <div key={a.id} className="card p-4">
            <div className="text-white font-semibold">{a.title}</div>
            <div className="text-gray-400 text-sm mt-1">{a.content}</div>
            <div className="text-gray-600 text-xs mt-2">{new Date(a.created_at).toLocaleDateString()}</div>
          </div>
        ))}
        {!list.length && <div className="text-gray-500 text-sm">E'lonlar yo'q</div>}
      </div>
    </div>
  );
}
