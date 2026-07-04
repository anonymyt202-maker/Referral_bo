import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Layout({ links, children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <div className="min-h-screen flex">
      <aside className="w-64 bg-panel/80 border-r border-border p-5 hidden md:flex flex-col">
        <div className="text-xl font-extrabold mb-8">
          <span className="text-white">Grand</span>{' '}
          <span className="text-neon">School</span>
        </div>
        <nav className="flex-1 space-y-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            >
              <span>{l.icon}</span>
              <span>{l.label}</span>
            </NavLink>
          ))}
        </nav>
        <button onClick={handleLogout} className="sidebar-link mt-4 text-red-400">
          🚪 Chiqish
        </button>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="flex items-center justify-between px-6 py-4 border-b border-border bg-panel/50 backdrop-blur">
          <div className="text-gray-300 text-sm">Xush kelibsiz, <span className="text-neon">{user?.full_name}</span></div>
          <div className="text-xs text-gray-500 uppercase tracking-wide">{user?.role}</div>
        </header>
        <main className="flex-1 p-4 md:p-6 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
