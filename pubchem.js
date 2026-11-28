const cache = new Map(); //map = diccionario, guarda valor bajo una llave y lo recuperas con esa llave, memoria del serv
const TTL = 60 * 60 * 1000; //time to live, cuanto tiempo vale un dato guardado = una hora

async function consultarCompuesto(nombre){
    const llave = nombre.trim().toLowerCase(); //normaliza el nombre para evitar mayusculas y minusculas


const guardado = cache.get(llave); //busca si ya se busco el compuesto, devuelve undefined si no existe

if (guardado && Date.now() - guardado.fecha < TTL){ //guardado && evita leer al fecha de algo que no existe, date.now devuelve el momento actual
    //guardado.fecha es el momento en que se guardó el dato restarlos da la antiguedad en milisegundos si la antiguedad es menor que ttl
    //(menos de una hora) el dato sigue vigente y se devuelve sin llamar a PubChem
    return guardado.datos;
}

const url = `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/${encodeURIComponent(llave)}/property/MolecularFormula,MolecularWeight,IUPACName/JSON`;


let res;
try{
    res = await fetch(url, {signal: AbortSignal.timeout(5000) }); //crea una señal que cancela la petición a los 5 segundos, si se cancela
    //se lanza un error y el catch lo convierte en mensaje
} catch(e){
    throw new Error('Pubchem no respondió a tiempo');
}

if(res.status === 404) { //404 no existe el compuesto en pubchem
    cache.set(llave, {datos: null, fecha: Date.now()});
    return null;
}

if(!res.ok) throw new Error('Pubchem devolvió un error'); //cualquier otra respuesta fallida es problema de pubchem y se lanza como error

const json = await res.json(); //convierte la respuesta en json
const props = json?.PropertyTable?.Properties?.[0];
if(!props) return null;

const datos = {
    formula: props.MolecularFormula,
    pesoMolecular: props.MolecularWeight,
    nombre: props.IUPACName
};

cache.set(llave, {datos, fecha: Date.now() });
return datos;

}

module.exports = {consultarCompuesto}; 