import { useState, useMemo, useCallback, useEffect } from 'react';
import { AuthContext } from './AuthContext.js';
import { registrarAlExpirar } from '../api.js';

function leerPayload(token) {
  try {
    const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(atob(base64));
  } catch {
    return null;
  }
}

export default function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token'));

  const login = useCallback((nuevoToken) => {
    localStorage.setItem('token', nuevoToken);
    setToken(nuevoToken);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    setToken(null);
  }, []);

  useEffect(() => {
    registrarAlExpirar(logout);
  }, [logout]);

  const rol = useMemo(() => (token ? leerPayload(token)?.rol ?? null : null), [token]);

  const value = useMemo(
    () => ({ token, rol, estaAutenticado: !!token, esAdmin: rol === 'admin', login, logout }),
    [token, rol, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}