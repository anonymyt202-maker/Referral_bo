import React, { useEffect, useState } from 'react';
import api from '../../services/api';

export default function AdminGroups() {
  const [groups, setGroups] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [allStudents, setAllStudents] = useState([]);
  const [form, setForm] = useState({ name: '', subject_id: '', teacher_id: '' });
  const [expanded, setExpanded] = useState(null); // qaysi guruh ochilgan
  const [teacherDraft, setTeacherDraft] = useState('');
  const [addStudentId, setAddStudentId] = useState('');

  async function load() {
    const [g, s, t, st] = await Promise.all([
      api.get('/groups'),
      api.get('/groups/subjects/all'),
      api.get('/admin/users', { params: { role: 'teacher' } }),
      api.get('/students')
    ]);
    setGroups(g.data);
    setSubjects(s.data);
    setTeachers(t.data);
    setAllStudents(st.data);
  }

  useEffect(() => { load(); }, []);

  async function handleCreate(e) {
    e.preventDefault();
    await api.post('/groups', form);
    setForm({ name: '', subject_id: '', teacher_id: '' });
    load();
  }

  async function handleDelete(id) {
    if (!confirm('Guruh o\'chirilsinmi? Bu guruhga biriktirilgan o\'quvchilar "guruhsiz" holatga o\'tadi.')) return;
    await api.delete(`/groups/${id}`);
    if (expanded === id) setExpanded(null);
    load();
  }

  function toggleExpand(g) {
    if (expanded === g.id) {
      setExpanded(null);
    } else {
      setExpanded(g.id);
      setTeacherDraft(g.teacher_id || '');
      setAddStudentId('');
    }
  }

  async function handleChangeTeacher(groupId) {
    await api.put(`/groups/${groupId}`, { teacher_id: teacherDraft || null });
    load();
  }

  async function handleAddStudent(groupId) {
    if (!addStudentId) return;
    await api.put(`/students/${addStudentId}`, { group_id: groupId });
    setAddStudentId('');
    load();
  }

  async function handleRemoveStudent(studentId) {
    await api.put(`/students/${studentId}`, { group_id: null });
    load();
  }

  const studentsInGroup = (groupId) => allStudents.filter((s) => s.group_id === groupId);
  const studentsWithoutThisGroup = (groupId) => allStudents.filter((s) => s.group_id !== groupId);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Guruhlar</h1>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card p-5">
          <div className="text-gray-300 mb-3">Yangi guruh</div>
          <form onSubmit={handleCreate} className="space-y-3">
            <input className="input-neon" placeholder="Guruh nomi" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            <select className="input-neon" value={form.subject_id} onChange={(e) => setForm({ ...form, subject_id: e.target.value })}>
              <option value="">Fan tanlang</option>
              {subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
            <select className="input-neon" value={form.teacher_id} onChange={(e) => setForm({ ...form, teacher_id: e.target.value })}>
              <option value="">O'qituvchi tanlang</option>
              {teachers.map((t) => <option key={t.id} value={t.id}>{t.full_name}</option>)}
            </select>
            <button className="btn-primary w-full" type="submit">Yaratish</button>
          </form>
        </div>

        <div className="card p-5">
          <div className="text-gray-300 mb-3">Guruhlar ({groups.length})</div>
          <div className="space-y-2 max-h-[32rem] overflow-y-auto">
            {groups.map((g) => (
              <div key={g.id} className="border border-border/60 rounded-xl overflow-hidden">
                <div
                  onClick={() => toggleExpand(g)}
                  className="flex items-center justify-between py-2 px-3 text-sm cursor-pointer hover:bg-panel2/40"
                >
                  <div>
                    <div className="text-white">{g.name}</div>
                    <div className="text-gray-500 text-xs">
                      {g.subject_name || '—'} · {g.teacher_name || 'ustoz biriktirilmagan'} · {studentsInGroup(g.id).length} o'quvchi
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-gray-500 text-xs">{expanded === g.id ? '▲' : '▼'}</span>
                    <button
                      onClick={(e) => { e.stopPropagation(); handleDelete(g.id); }}
                      className="text-red-400 text-xs"
                    >
                      O'chirish
                    </button>
                  </div>
                </div>

                {expanded === g.id && (
                  <div className="bg-panel2/30 p-3 space-y-4 border-t border-border/60">
                    {/* Ustozni almashtirish */}
                    <div>
                      <label className="text-gray-500 text-xs block mb-1">Ustozni almashtirish</label>
                      <div className="flex gap-2">
                        <select
                          className="input-neon !py-2 flex-1"
                          value={teacherDraft}
                          onChange={(e) => setTeacherDraft(e.target.value)}
                        >
                          <option value="">— Ustoz yo'q —</option>
                          {teachers.map((t) => <option key={t.id} value={t.id}>{t.full_name}</option>)}
                        </select>
                        <button onClick={() => handleChangeTeacher(g.id)} className="text-neon text-xs whitespace-nowrap px-3">Saqlash</button>
                      </div>
                    </div>

                    {/* Guruhdagi o'quvchilar */}
                    <div>
                      <label className="text-gray-500 text-xs block mb-1">
                        Guruhdagi o'quvchilar ({studentsInGroup(g.id).length})
                      </label>
                      <div className="space-y-1 max-h-40 overflow-y-auto">
                        {studentsInGroup(g.id).map((s) => (
                          <div key={s.id} className="flex items-center justify-between text-sm bg-panel/60 rounded-lg px-3 py-1.5">
                            <span className="text-white">{s.full_name}</span>
                            <button onClick={() => handleRemoveStudent(s.id)} className="text-red-400 text-xs">Chiqarish</button>
                          </div>
                        ))}
                        {!studentsInGroup(g.id).length && (
                          <div className="text-gray-500 text-xs">Bu guruhda hali o'quvchi yo'q</div>
                        )}
                      </div>
                    </div>

                    {/* Yangi o'quvchi qo'shish */}
                    <div>
                      <label className="text-gray-500 text-xs block mb-1">Guruhga o'quvchi qo'shish</label>
                      <div className="flex gap-2">
                        <select
                          className="input-neon !py-2 flex-1"
                          value={addStudentId}
                          onChange={(e) => setAddStudentId(e.target.value)}
                        >
                          <option value="">O'quvchini tanlang</option>
                          {studentsWithoutThisGroup(g.id).map((s) => (
                            <option key={s.id} value={s.id}>
                              {s.full_name} {s.group_name ? `(hozir: ${s.group_name})` : '(guruhsiz)'}
                            </option>
                          ))}
                        </select>
                        <button onClick={() => handleAddStudent(g.id)} className="btn-primary !py-2 text-sm whitespace-nowrap px-3">Qo'shish</button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
            {!groups.length && <div className="text-gray-500 text-sm">Hozircha guruh yo'q</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
