import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {
    return (
        <>
            <nav>
                <NavLink to="/materiales" end>Materiales</NavLink> {' '}
                <NavLink to="/materiales/nuevo">Agergar</NavLink> {' '}
                <NavLink to="/login">Cerrar Sesión</NavLink>
            </nav>
            <main>
                <Outlet /> 
            </main>
        </>
    );
}