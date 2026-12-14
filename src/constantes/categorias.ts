import { PALETA } from '@/constantes/tema';
import type { Categoria } from '@/tipos/lugar';

// Las 12 categorías del Excel de oferta turística, en el mismo orden, y al final los puntos verdes.
// Si el Excel trae una categoría nueva, agrégala aquí, en IdCategoria (src/tipos/lugar.ts)
// y en CATEGORIAS_EXCEL (herramientas/generar-lugares.ts).
// Los nombres de cada categoría, en español e inglés, están en src/constantes/textos.ts.
// colorMapa solo se usa en los puntos y filtros del mapa, para distinguir cada categoría.
// En tarjetas y listas los íconos van con el estilo azul de la marca.
export const CATEGORIAS: Categoria[] = [
  { id: 'camping', icono: 'camping', colorMapa: PALETA.verde[600] },
  { id: 'cabanas', icono: 'cabanas', colorMapa: PALETA.verde[800] },
  { id: 'hoteles', icono: 'hoteles', colorMapa: PALETA.azul[500] },
  { id: 'departamentos', icono: 'departamentos', colorMapa: PALETA.azul[800] },
  { id: 'hospedaje', icono: 'hospedaje', colorMapa: PALETA.celeste[700] },
  { id: 'restaurantes', icono: 'restaurantes', colorMapa: PALETA.magenta[500] },
  { id: 'venta-comida', icono: 'ventaComida', colorMapa: PALETA.amarillo[600] },
  { id: 'lugares-turisticos', icono: 'lugaresTuristicos', colorMapa: PALETA.magenta[800] },
  { id: 'excursiones', icono: 'excursiones', colorMapa: PALETA.celeste[500] },
  { id: 'artesania', icono: 'artesania', colorMapa: PALETA.amarillo[800] },
  { id: 'fiestas-eventos', icono: 'fiestasEventos', colorMapa: PALETA.magenta[300] },
  { id: 'transporte', icono: 'transporte', colorMapa: PALETA.neutro[700] },
  // No viene del Excel: sale del KMZ de puntos verdes (npm run datos:puntos-verdes)
  {
    id: 'puntos-verdes',
    icono: 'puntosVerdes',
    colorMapa: PALETA.verde[400],
    comercial: false,
  },
];

export function esComercial(id: string | undefined) {
  return obtenerCategoria(id)?.comercial !== false;
}

export function obtenerCategoria(id: string | undefined) {
  return CATEGORIAS.find((categoria) => categoria.id === id);
}
