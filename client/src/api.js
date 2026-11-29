let alExpirar = null;

export function registrarAlExpirar(fn){
    alExpirar = fn;
}

function textoError(datos){
    return datos?.error || datos?.mensaje || 'Ocurrió un error';
}

export async function apiFetch(ruta, {metodo = 'GET', body, auth = true} = {}){
    const headers = {};
    if(body !== undefined) headers['Content-Type'] = 'application/json';
    const token = localStorage.getItem('token');
    if (auth && token) headers['Authorization'] = `Bearer ${token}`;

    let res;
    try{
        res = await fetch(ruta, {
            method: metodo,
            headers,
            body: body!== undefined ? JSON.stringify(body): undefined,
        });
    } catch {
        return { ok: false, status: 0, error: 'Error al conectar con el servidor'};
    }

    let datos = null;
    try{ datos = await res.json();} catch {}

    if (res.status === 401 && auth) {
        if(alExpirar) alExpirar();
        return {ok: false, status: 401, error: 'Tu sesión expiró, inicia sesión de nuevo'}
    }
    if(!res.ok) return {ok: false, status: res.status, error: textoError(datos)};

    return {ok: true, status: res.status, datos};
}