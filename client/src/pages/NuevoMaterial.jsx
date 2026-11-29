import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFetch } from '../api.js';

export default function NuevoMaterial() {
  const [form, setForm] = useState({ nombre: '', lote: '', fechaCad: '', cantidadDisp: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  function cambiar(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    const res = await apiFetch('/material/add', {
      metodo: 'POST',
      body: { ...form, cantidadDisp: Number(form.cantidadDisp) },
    });

    if (!res.ok) return setError(res.error);
    navigate('/materiales');
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Agregar material</h1>
      {error && <p role="alert">{error}</p>}
      <input name="nombre" placeholder="Material" required value={form.nombre} onChange={cambiar} />
      <input name="lote" placeholder="Lote" required value={form.lote} onChange={cambiar} />
      <input name="fechaCad" type="date" required value={form.fechaCad} onChange={cambiar} />
      <input name="cantidadDisp" type="number" min="0" placeholder="Cantidad disponible" required
        value={form.cantidadDisp} onChange={cambiar} />
      <button type="submit">Guardar</button>
    </form>
  );
}