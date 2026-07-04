import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

const ROLE_HOME = {
  admin: '/admin',
  teacher: '/teacher',
  parent: '/parent',
  student: '/student'
};

export default function Login() {
  const [loginValue, setLoginValue] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login(loginValue, password);
      navigate(ROLE_HOME[user.role] || '/');
    } catch (err) {
      setError(err.response?.data?.error || 'Login yoki parol xato');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="card w-full max-w-sm p-8">
        <div className="text-center mb-8">
          <div className="text-3xl font-extrabold tracking-wide">
            <span className="text-white">GRAND</span>{' '}
            <span className="text-neon drop-shadow-glow">SCHOOL</span>
          </div>
          <p className="text-gray-400 mt-2">Xush kelibsiz! Tizimga kiring</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            className="input-neon"
            placeholder="Login"
            value={loginValue}
            onChange={(e) => setLoginValue(e.target.value)}
            autoFocus
          />
          <input
            className="input-neon"
            placeholder="Parol"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && (
            <div className="text-red-400 text-sm bg-red-900/20 border border-red-800 rounded-lg px-3 py-2">
              {error}
            </div>
          )}

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? 'Tekshirilmoqda...' : 'KIRISH'}
          </button>
        </form>

        <p className="text-center text-gray-500 text-xs mt-6">
          Login/parolingiz yo'q bo'lsa, administratorga murojaat qiling.
        </p>
      </div>
    </div>
  );
}
