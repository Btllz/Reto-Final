import { useState, useEffect, useCallback } from 'react';
import { apiFetch } from '../api.js';
import { useAuth } from '../context/AuthContext.js';

export default function Materiales() {
  const { esAdmin } = useAuth();
  const [materiales, setMateriales] = useState([]);
  const [error, setError] = useState('');
  const [info, setInfo] = useState({});

  const cargar = useCallback(async () => {
    const res = await apiFetch('/material/ver');
    if (!res.ok) return setError(res.error);
    setError('');
    setMateriales(res.datos.materiales);
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  async function salida(id) {
    const res = await apiFetch(`/material/salida/${id}`, { metodo: 'POST' });
    if (!res.ok) setError(res.error);
    cargar();
  }

  async function borrar(id) {
    if (!confirm('¿Seguro que quieres borrar este material?')) return;
    const res = await apiFetch(`/material/delete/${id}`, { metodo: 'DELETE' });
    if (!res.ok) return setError(res.error);
    cargar();
  }

  async function verInfo(id) {
    const res = await apiFetch(`/material/info/${id}`);
    if (!res.ok) return setError(res.error);
    const i = res.datos.infoExterna;
    setInfo((prev) => ({
      ...prev,
      [id]: i ? `${i.formula} | ${i.pesoMolecular} g/mol | ${i.nombre}` : 'Sin información disponible',
    }));
  }

  return (
    <section>
      <h1>Lista de materiales</h1>
      {error && <p role="alert">{error}</p>}
      <button onClick={cargar}>Actualizar</button>

      <ul>
        {materiales.map((m) => (
          <li key={m._id}>
            {m.nombre} | lote: {m.lote} | Disponibles: {m.cantidadDisp} | Caduca:{' '}
            {new Date(m.fechaCad).toLocaleDateString('en-GB', { timeZone: 'UTC' })}{' '}
            <button onClick={() => salida(m._id)} disabled={m.cantidadDisp === 0}>Salida</button>
            {esAdmin && <button onClick={() => borrar(m._id)}>Borrar</button>}
            <button onClick={() => verInfo(m._id)}>Ver información</button>
            {info[m._id] && <div>{info[m._id]}</div>}
          </li>
        ))}
      </ul>
    </section>
  );
}