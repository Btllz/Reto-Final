import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Login from './pages/Login.jsx';
import Registro from './pages/Registro.jsx';
import Materiales from './pages/Materiales.jsx';
import NuevoMaterial from './pages/nuevomaterial.jsx';
import NoEncontrada from './pages/noencontrada.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="login" element={<Login />} />
      <Route path="/registro" element={<Registro />} />  

  <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/materiales" replace />} /> 
        <Route path="/materiales" element={<Materiales />} />
        <Route path="/materiales/nuevo" element={<NuevoMaterial />} />
      </Route>

      <Route path="*" element={<NoEncontrada />} />
    </Routes>
  )
}