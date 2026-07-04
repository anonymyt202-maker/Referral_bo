import React, { useEffect, useState } from 'react';
import api from '../../services/api';

const STATUS_COLORS = { paid: 'text-neon', pending: 'text-yellow-400', overdue: 'text-red-400' };

export default function AdminPayments() {
  const [payments, setPayments] = useState([]);
  const [filter, setFilter] = useState('');

  async function load() {
    const res = await api.get('/payments', { params: filter ? { status: filter } : {} });
    setPayments(res.data);
  }

  useEffect(() => { load(); }, [filter]);

  async function markPaid(id) {
    await api.post(`/payments/${id}/mark-paid`);
    load();
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">To'lovlar</h1>

      <div className="flex gap-2">
        {['', 'paid', 'pending', 'overdue'].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-4 py-2 rounded-full border ${filter === s ? 'bg-neon text-black border-neon' : 'border-border text-gray-300'}`}
          >
            {s || 'Hammasi'}
          </button>
        ))}
      </div>

      <div className="card p-5 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-gray-400 text-left border-b border-border">
              <th className="py-2 pr-4">O'quvchi</th>
              <th className="py-2 pr-4">Oy</th>
              <th className="py-2 pr-4">Summa</th>
              <th className="py-2 pr-4">Muddat</th>
              <th className="py-2 pr-4">Holat</th>
              <th className="py-2 pr-4"></th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p) => (
              <tr key={p.id} className="border-b border-border/40">
                <td className="py-2 pr-4 text-white">{p.full_name}</td>
                <td className="py-2 pr-4">{p.month}</td>
                <td className="py-2 pr-4">{Number(p.amount).toLocaleString()} so'm</td>
                <td className="py-2 pr-4">{p.due_date?.slice(0, 10)}</td>
                <td className={`py-2 pr-4 font-medium ${STATUS_COLORS[p.status]}`}>{p.status}</td>
                <td className="py-2 pr-4">
                  {p.status !== 'paid' && (
                    <button onClick={() => markPaid(p.id)} className="text-neon text-xs">To'landi deb belgilash</button>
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
