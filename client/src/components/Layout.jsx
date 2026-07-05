import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Layout({ links, children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <div className="min-h-screen flex">
      {/* Desktop sidebar */}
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

      {/* Mobil uchun to'liq ekranli ochiladigan menyu */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/70" onClick={() => setMenuOpen(false)} />
          <div className="absolute top-0 left-0 h-full w-72 bg-panel p-5 flex flex-col border-r border-border">
            <div className="flex items-center justify-between mb-8">
              <div className="text-xl font-extrabold">
                <span className="text-white">Grand</span>{' '}
                <span className="text-neon">School</span>
              </div>
              <button onClick={() => setMenuOpen(false)} className="text-gray-400 text-2xl leading-none">×</button>
            </div>
            <nav className="flex-1 space-y-1 overflow-y-auto">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.end}
                  onClick={() => setMenuOpen(false)}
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
          </div>
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="flex items-center justify-between px-4 md:px-6 py-4 border-b border-border bg-panel/50 backdrop-blur">
          <div className="flex items-center gap-3">
            {/* Mobil uchun hamburger tugma */}
            <button
              onClick={() => setMenuOpen(true)}
              className="md:hidden text-neon text-2xl leading-none"
              aria-label="Menyu"
            >
              ☰
            </button>
            <div className="text-gray-300 text-sm">
              Xush kelibsiz, <span className="text-neon">{user?.full_name}</span>
            </div>
          </div>
          <div className="text-xs text-gray-500 uppercase tracking-wide">{user?.role}</div>
        </header>
        <main className="flex-1 p-4 md:p-6 overflow-y-auto pb-20 md:pb-6">{children}</main>

        {/* Mobil uchun pastki tezkor navigatsiya (birinchi 4ta link) */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-panel/95 border-t border-border backdrop-blur flex justify-around py-2 z-40">
          {links.slice(0, 4).map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) => `flex flex-col items-center text-xs gap-1 px-2 ${isActive ? 'text-neon' : 'text-gray-400'}`}
            >
              <span className="text-lg">{l.icon}</span>
              <span className="truncate max-w-[60px]">{l.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  );
}
