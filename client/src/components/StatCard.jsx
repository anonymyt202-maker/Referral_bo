import React from 'react';

export default function StatCard({ title, value, subtitle, accent = 'neon' }) {
  const colorClass = accent === 'blue' ? 'text-neonBlue' : 'text-neon';
  return (
    <div className="card p-5">
      <div className="text-gray-400 text-sm mb-1">{title}</div>
      <div className={`text-2xl font-bold ${colorClass}`}>{value}</div>
      {subtitle && <div className="text-gray-500 text-xs mt-1">{subtitle}</div>}
    </div>
  );
}
