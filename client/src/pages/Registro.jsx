import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { apiFetch } from '../api.js';

export default function Registro() {
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setCargando(true);

    const res = await apiFetch('/material/register', {
      metodo: 'POST',
      body: { correo, password },
      auth: false,
    });

    setCargando(false);
    if (!res.ok) return setError(res.error);

    navigate('/login', { replace: true });
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Registro</h1>
      {error && <p role="alert">{error}</p>}
      <input type="email" placeholder="correo@correo.com" required
        value={correo} onChange={(e) => setCorreo(e.target.value)} />
      <input type="password" placeholder="contraseña" required
        value={password} onChange={(e) => setPassword(e.target.value)} />
      <button type="submit" disabled={cargando}>
        {cargando ? 'Creando...' : 'Continuar'}
      </button>
      <Link to="/login">Ya tengo cuenta</Link>
    </form>
  );
}