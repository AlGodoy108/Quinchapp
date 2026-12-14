import { ISLAS, type Isla } from '@/constantes/islas';
import datosLugares from '@/constantes/lugares.json';
import datosPuntosVerdes from '@/constantes/puntosVerdes.json';
import { TEXTOS } from '@/constantes/textos';
import type { Lugar } from '@/tipos/lugar';
import {
  coincideBusqueda,
  limpiarParaBusqueda,
  palabrasDeBusqueda,
} from '@/utilidades/buscarTexto';

// lugares.json se genera desde el Excel con "npm run datos" (herramientas/generar-lugares.ts).
// puntosVerdes.json se genera desde el KMZ con "npm run datos:puntos-verdes".
// No los edites a mano: cambia el Excel o el KMZ y vuelve a correr el comando.
const LUGARES = [...datosLugares, ...datosPuntosVerdes] as Lugar[];

// "isla" sola no dice cuál isla: muestra todas, pero no filtra lugares por isla
const PALABRAS_ISLA = new Set(['isla', 'islas', 'island', 'islands']);

type FiltroLugares = {
  categoriaId?: string;
  busqueda?: string;
  islaId?: string;
};

// Textos en que se busca: nombre, categoría, subcategoría, dirección y materiales,
// en español y en inglés, para que funcione con la app en cualquier idioma
function textosBuscables(lugar: Lugar) {
  const { es, en } = TEXTOS;
  const materiales = lugar.materiales ?? [];
  return [
    lugar.nombre,
    lugar.en?.nombre,
    es.categorias[lugar.categoriaId],
    en.categorias[lugar.categoriaId],
    lugar.subcategoria,
    lugar.en?.subcategoria,
    lugar.direccion,
    ...materiales,
    ...materiales.map((material) => en.materiales[material]),
  ];
}

// Isla en que está un lugar, según su dirección ("Rampa de Achao, Isla Caguach" → Caguach).
// Primero se revisan las islas chicas: Achao aparece en direcciones de otras islas.
export function obtenerIslaDeLugar(lugar: Lugar): Isla | undefined {
  const direccion = ` ${limpiarParaBusqueda(lugar.direccion ?? '')} `;
  const enDireccion = (isla: Isla) =>
    isla.localidades.some((localidad) => direccion.includes(` ${localidad} `));
  return (
    ISLAS.find((isla) => isla.id !== 'quinchao' && enDireccion(isla)) ?? ISLAS.find(enDireccion)
  );
}

// Islas que coinciden con lo que se escribió en el buscador
export function buscarIslas(busqueda: string) {
  const palabras = palabrasDeBusqueda(busqueda);
  if (palabras.length === 0) {
    return [];
  }
  const especificas = palabras.filter((palabra) => !PALABRAS_ISLA.has(palabra));
  return ISLAS.filter((isla) => coincideBusqueda(especificas, [isla.nombre]));
}

// Islas nombradas con su nombre ("llingua"), no solo con la palabra "isla"
function islasNombradas(busqueda: string) {
  const tieneNombre = palabrasDeBusqueda(busqueda).some((palabra) => !PALABRAS_ISLA.has(palabra));
  return tieneNombre ? buscarIslas(busqueda) : [];
}

// Cuando exista una API o base de datos, solo hay que cambiar este archivo
export function obtenerLugares({ categoriaId, busqueda, islaId }: FiltroLugares = {}) {
  // Sin tildes, mayúsculas ni signos: "camping." o "¿museo?" buscan "camping" y "museo"
  const palabras = palabrasDeBusqueda(busqueda ?? '');
  // Buscar "Caguach" también trae los lugares que están en esa isla
  const islas = islasNombradas(busqueda ?? '');

  return LUGARES.filter((lugar) => {
    if (categoriaId && lugar.categoriaId !== categoriaId) {
      return false;
    }
    const isla = obtenerIslaDeLugar(lugar);
    if (islaId && isla?.id !== islaId) {
      return false;
    }
    return (
      coincideBusqueda(palabras, textosBuscables(lugar)) ||
      islas.some((buscada) => buscada.id === isla?.id)
    );
  });
}

export function obtenerLugaresDestacados() {
  return LUGARES.filter((lugar) => lugar.destacado);
}

export function obtenerLugarPorId(id: string) {
  return LUGARES.find((lugar) => lugar.id === id);
}
