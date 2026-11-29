import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.js';

export default function RutaProtegida({ soloAdmin = false }) {
  const { estaAutenticado, esAdmin } = useAuth();

  if (!estaAutenticado) return <Navigate to="/login" replace />;
  if (soloAdmin && !esAdmin) return <Navigate to="/materiales" replace />;

  return <Outlet />;
}