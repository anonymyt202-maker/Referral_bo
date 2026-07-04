import React, { useEffect, useState } from 'react';
import api from '../../services/api';

const STATUSES = [
  { value: 'present', label: 'Keldi', color: 'bg-neon text-black' },
  { value: 'absent', label: 'Kelmadi', color: 'bg-red-500 text-white' },
  { value: 'late', label: 'Kechikdi', color: 'bg-yellow-500 text-black' },
  { value: 'excused', label: 'Sababli', color: 'bg-gray-500 text-white' }
];

export default function TeacherAttendance() {
  const [groups, setGroups] = useState([]);
  const [groupId, setGroupId] = useState('');
  const [students, setStudents] = useState([]);
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [marks, setMarks] = useState({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    api.get('/groups/mine').then((res) => {
      setGroups(res.data);
      if (res.data.length) setGroupId(res.data[0].id);
    });
  }, []);

  useEffect(() => {
    if (!groupId) return;
    api.get(`/groups/${groupId}/students`).then((res) => setStudents(res.data));
  }, [groupId]);

  function setMark(studentId, status) {
    setMarks((m) => ({ ...m, [studentId]: status }));
  }

  async function handleSave() {
    const records = students.map((s) => ({
      student_id: s.id,
      group_id: Number(groupId),
      date,
      status: marks[s.id] || 'present'
    }));
    await api.post('/attendance/bulk', { records });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Davomat</h1>

      <div className="flex gap-3 flex-wrap">
        <select className="input-neon w-auto" value={groupId} onChange={(e) => setGroupId(e.target.value)}>
          {groups.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
        </select>
        <input type="date" className="input-neon w-auto" value={date} onChange={(e) => setDate(e.target.value)} />
      </div>

      <div className="card p-5 space-y-2">
        {students.map((s) => (
          <div key={s.id} className="flex items-center justify-between border-b border-border/40 py-2">
            <span className="text-white text-sm">{s.full_name}</span>
            <div className="flex gap-1">
              {STATUSES.map((st) => (
                <button
                  key={st.value}
                  onClick={() => setMark(s.id, st.value)}
                  className={`px-2 py-1 rounded-lg text-xs ${marks[s.id] === st.value ? st.color : 'bg-panel2 text-gray-400'}`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>
        ))}
        {!students.length && <div className="text-gray-500 text-sm">Guruhda o'quvchi yo'q</div>}
      </div>

      <button onClick={handleSave} className="btn-primary">Saqlash</button>
      {saved && <div className="text-neon text-sm">Saqlandi ✓</div>}
    </div>
  );
}
