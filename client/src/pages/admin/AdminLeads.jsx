import React, { useEffect, useState } from 'react';
import api from '../../services/api';

const STAGES = ['new', 'contacted', 'trial', 'registered', 'rejected'];
const STAGE_LABELS = { new: 'Yangi', contacted: "Bog'lanildi", trial: 'Trial dars', registered: "Ro'yxatdan o'tdi", rejected: 'Yo\'qotildi' };

export default function AdminLeads() {
  const [leads, setLeads] = useState([]);
  const [form, setForm] = useState({ full_name: '', phone: '', source: '', notes: '' });

  async function load() {
    const res = await api.get('/misc/leads');
    setLeads(res.data);
  }

  useEffect(() => { load(); }, []);

  async function handleCreate(e) {
    e.preventDefault();
    await api.post('/misc/leads', form);
    setForm({ full_name: '', phone: '', source: '', notes: '' });
    load();
  }

  async function moveStage(id, status) {
    await api.put(`/misc/leads/${id}/status`, { status });
    load();
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Lead CRM</h1>

      <form onSubmit={handleCreate} className="card p-5 grid md:grid-cols-4 gap-3">
        <input className="input-neon" placeholder="F.I.Sh" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} required />
        <input className="input-neon" placeholder="Telefon" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        <input className="input-neon" placeholder="Manba (Instagram, referral...)" value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })} />
        <button className="btn-primary" type="submit">Qo'shish</button>
      </form>

      <div className="grid md:grid-cols-5 gap-4">
        {STAGES.map((stage) => (
          <div key={stage} className="card p-4 min-h-[300px]">
            <div className="text-gray-300 font-semibold mb-3">{STAGE_LABELS[stage]}</div>
            <div className="space-y-2">
              {leads.filter((l) => l.status === stage).map((l) => (
                <div key={l.id} className="bg-panel2/60 border border-border rounded-lg p-3 text-sm">
                  <div className="text-white">{l.full_name}</div>
                  <div className="text-gray-500 text-xs">{l.phone}</div>
                  <select
                    value={l.status}
                    onChange={(e) => moveStage(l.id, e.target.value)}
                    className="mt-2 w-full bg-panel border border-border rounded px-2 py-1 text-xs text-gray-300"
                  >
                    {STAGES.map((s) => <option key={s} value={s}>{STAGE_LABELS[s]}</option>)}
                  </select>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
