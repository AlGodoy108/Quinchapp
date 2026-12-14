import datosLugares from '@/constantes/lugares.json';
import datosPuntosVerdes from '@/constantes/puntosVerdes.json';
import { TEXTOS } from '@/constantes/textos';
import type { Lugar } from '@/tipos/lugar';
import { normalizarTexto } from '@/utilidades/normalizarTexto';

// lugares.json se genera desde el Excel con "npm run datos" (herramientas/generar-lugares.ts).
// puntosVerdes.json se genera desde el KMZ con "npm run datos:puntos-verdes".
// No los edites a mano: cambia el Excel o el KMZ y vuelve a correr el comando.
const LUGARES = [...datosLugares, ...datosPuntosVerdes] as Lugar[];

type FiltroLugares = {
  categoriaId?: string;
  busqueda?: string;
};

// Textos en que se busca: nombre, categoría, subcategoría, dirección y materiales,
// en español y en inglés, para que funcione con la app en cualquier idioma
function textosBuscables(lugar: Lugar) {
  const { es, en } = TEXTOS;
  const materiales = lugar.materiales ?? [];
  return [
    lugar.nombre,
    lugar.en?.nombre ?? '',
    es.categorias[lugar.categoriaId] ?? '',
    en.categorias[lugar.categoriaId] ?? '',
    lugar.subcategoria ?? '',
    lugar.en?.subcategoria ?? '',
    lugar.direccion ?? '',
    ...materiales,
    ...materiales.map((material) => en.materiales[material] ?? ''),
  ];
}

// Cuando exista una API o base de datos, solo hay que cambiar este archivo
export function obtenerLugares({ categoriaId, busqueda }: FiltroLugares = {}) {
  const texto = normalizarTexto(busqueda ?? '');

  return LUGARES.filter((lugar) => {
    if (categoriaId && lugar.categoriaId !== categoriaId) {
      return false;
    }
    return textosBuscables(lugar).some((campo) => normalizarTexto(campo).includes(texto));
  });
}

export function obtenerLugaresDestacados() {
  return LUGARES.filter((lugar) => lugar.destacado);
}

export function obtenerLugarPorId(id: string) {
  return LUGARES.find((lugar) => lugar.id === id);
}
