import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('ct_admin_token'));

  const login = (t) => { localStorage.setItem('ct_admin_token', t); setToken(t); };
  const logout = () => { localStorage.removeItem('ct_admin_token'); setToken(null); };

  return (
    <AuthContext.Provider value={{ token, isAdmin: !!token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
