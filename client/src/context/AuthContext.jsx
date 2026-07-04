import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('gs_user');
    return stored ? JSON.parse(stored) : null;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('gs_token');
    if (!token) {
      setLoading(false);
      return;
    }
    api.get('/auth/me')
      .then((res) => {
        setUser(res.data);
        localStorage.setItem('gs_user', JSON.stringify(res.data));
      })
      .catch(() => {
        localStorage.removeItem('gs_token');
        localStorage.removeItem('gs_user');
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  async function login(loginValue, password) {
    const res = await api.post('/auth/login', { login: loginValue, password });
    localStorage.setItem('gs_token', res.data.token);
    localStorage.setItem('gs_user', JSON.stringify(res.data.user));
    setUser(res.data.user);
    return res.data.user;
  }

  function logout() {
    localStorage.removeItem('gs_token');
    localStorage.removeItem('gs_user');
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
