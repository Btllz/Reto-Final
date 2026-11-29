import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.js';

export default function Layout() {
  const { esAdmin, logout } = useAuth();
  const navigate = useNavigate();

  function cerrarSesion() {
    logout();
    navigate('/login', { replace: true });
  }

  return (
    <>
      <nav>
        <NavLink to="/materiales" end>Materiales</NavLink>{' '}
        {esAdmin && <NavLink to="/materiales/nuevo">Agregar</NavLink>}{' '}
        <button onClick={cerrarSesion}>Cerrar sesión</button>
      </nav>
      <main>
        <Outlet />
      </main>
    </>
  );
}