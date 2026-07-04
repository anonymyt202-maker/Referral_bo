import React, { useEffect, useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import api from '../../services/api';
import StatCard from '../../components/StatCard.jsx';

export default function AdminDashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get('/reports/overview').then((res) => setData(res.data)).catch(() => {});
  }, []);

  if (!data) {
    return <div className="text-gray-400">Yuklanmoqda...</div>;
  }

  const revenueChart = data.groupProfitability.map((g) => ({ name: g.name, revenue: Number(g.revenue) }));

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Dashboard</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard title="Faol o'quvchilar" value={data.activeStudents} />
        <StatCard title="Umumiy davomat" value={`${data.avgAttendance}%`} accent="blue" />
        <StatCard title="Bu oy to'langan" value={`${Number(data.paymentsSummary.total_paid || 0).toLocaleString()} so'm`} />
        <StatCard title="Kutilayotgan to'lov" value={`${Number(data.paymentsSummary.total_pending || 0).toLocaleString()} so'm`} accent="blue" />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="card p-5">
          <div className="text-gray-300 mb-3">Guruhlar bo'yicha tushum</div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={revenueChart}>
              <XAxis dataKey="name" stroke="#8a9a94" fontSize={12} />
              <YAxis stroke="#8a9a94" fontSize={12} />
              <Tooltip contentStyle={{ background: '#0b1512', border: '1px solid #163a30' }} />
              <Bar dataKey="revenue" fill="#22ffb0" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5">
          <div className="text-gray-300 mb-3">O'qituvchilar (guruhlar soni)</div>
          <div className="space-y-2 max-h-56 overflow-y-auto">
            {data.teacherRatings.map((t, i) => (
              <div key={i} className="flex justify-between text-sm border-b border-border/50 py-2">
                <span className="text-gray-300">{t.full_name}</span>
                <span className="text-neon">{t.group_count} guruh</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
