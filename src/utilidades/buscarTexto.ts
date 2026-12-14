import { normalizarTexto } from '@/utilidades/normalizarTexto';

// Palabras que no ayudan a buscar ("restaurante en Achao" busca "restaurante" y "achao").
// Incluye las del inglés, porque la app también se usa en ese idioma.
const PALABRAS_VACIAS = new Set([
  'a',
  'al',
  'de',
  'del',
  'el',
  'en',
  'la',
  'las',
  'los',
  'y',
  'un',
  'una',
  'an',
  'and',
  'at',
  'in',
  'of',
  'on',
  'the',
  'to',
]);

// Quita tildes, mayúsculas y signos: "¡Restaurante.!" → "restaurante"
export function limpiarParaBusqueda(texto: string) {
  return normalizarTexto(texto)
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

// Separa lo que escribió la persona en palabras para buscar cada una por separado
export function palabrasDeBusqueda(texto: string) {
  const palabras = limpiarParaBusqueda(texto).split(' ').filter(Boolean);
  const utiles = palabras.filter((palabra) => !PALABRAS_VACIAS.has(palabra));
  return utiles.length > 0 ? utiles : palabras;
}

// Acepta plurales: "hoteles" encuentra "Hotel", "islas" encuentra "Isla"
function palabraCoincide(palabra: string, texto: string) {
  if (texto.includes(palabra)) {
    return true;
  }
  if (palabra.length > 4 && palabra.endsWith('es') && texto.includes(palabra.slice(0, -2))) {
    return true;
  }
  return palabra.length > 3 && palabra.endsWith('s') && texto.includes(palabra.slice(0, -1));
}

// true si todas las palabras aparecen en alguno de los campos (en cualquier orden)
export function coincideBusqueda(palabras: string[], campos: (string | undefined)[]) {
  if (palabras.length === 0) {
    return true;
  }
  const texto = limpiarParaBusqueda(campos.filter(Boolean).join(' '));
  return palabras.every((palabra) => palabraCoincide(palabra, texto));
}
