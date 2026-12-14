/// <reference types="node" />

// GENERA LOS PUNTOS VERDES DE LA APP DESDE EL ARCHIVO KMZ DE GOOGLE EARTH
//
// Uso:  npm run datos:puntos-verdes                     (usa el KMZ de assets/Base)
//       npm run datos:puntos-verdes -- ruta/a/otro.kmz  (usa otro KMZ)
//
// Lee los puntos del KMZ y escribe src/constantes/puntosVerdes.json, que la app suma
// a los lugares del Excel (categoría "Puntos verdes").
//
// Qué se incluye:
//   - Los puntos numerados ("Nº3 Punto Verde Predio municipal") y los de INCLUIR_ADEMAS.
//   - Todo lo demás (zonas, polígonos, marcas de trabajo como "punto verde 3 ok") se deja
//     fuera y se muestra al final, para revisarlo a mano.
// Los materiales que recibe cada punto salen de la descripción del KMZ.

import { readFileSync, writeFileSync } from 'node:fs';

import { strFromU8, unzipSync } from 'fflate';

import type { Lugar } from '../src/tipos/lugar';

const KMZ_POR_DEFECTO = 'assets/Base/puntos verdes Quinchao 2026.kmz';
const SALIDA = 'src/constantes/puntosVerdes.json';

// Puntos sin número que sí son puntos verdes (nombre en minúsculas y sin tildes)
const INCLUIR_ADEMAS = ['punto verde mirador'];

// Palabra que aparece en la descripción → nombre del material en la app (en este orden)
const MATERIALES: [RegExp, string][] = [
  [/botella|plastic/, 'Botellas plásticas'],
  [/lata|aluminio/, 'Latas de aluminio'],
  [/vidrio/, 'Vidrio'],
  [/papel/, 'Papel'],
  [/carton/, 'Cartón'],
  [/organico/, 'Residuos orgánicos'],
];

type Marca = {
  nombre: string;
  descripcion: string;
  coordenadas?: { latitude: number; longitude: number };
  esPunto: boolean;
};

function normalizar(texto: string) {
  return texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
}

function limpiarTexto(texto: string) {
  return (
    texto
      .replace(/<!\[CDATA\[|\]\]>/g, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      // En el KMZ hay tildes al revés: "Cartòn", "Trànsito"
      .replace(/à/g, 'á')
      .replace(/ò/g, 'ó')
      .replace(/\s+/g, ' ')
      .trim()
  );
}

function etiqueta(bloque: string, nombre: string) {
  const resultado = bloque.match(new RegExp(`<${nombre}>([\\s\\S]*?)</${nombre}>`));
  return resultado ? limpiarTexto(resultado[1]) : '';
}

function leerMarcas(rutaKmz: string): Marca[] {
  const archivos = unzipSync(readFileSync(rutaKmz));
  const nombreKml = Object.keys(archivos).find((ruta) => ruta.toLowerCase().endsWith('.kml'));
  if (!nombreKml) {
    throw new Error(`El archivo ${rutaKmz} no trae ningún .kml adentro.`);
  }
  const kml = strFromU8(archivos[nombreKml]);

  return [...kml.matchAll(/<Placemark[\s\S]*?<\/Placemark>/g)].map(([bloque]) => {
    // KML guarda "longitud,latitud,altura"
    const [longitude, latitude] = etiqueta(bloque, 'coordinates')
      .split(/[\s,]+/)
      .map(Number);
    const esPunto = /<Point>/.test(bloque);
    return {
      nombre: etiqueta(bloque, 'name'),
      descripcion: etiqueta(bloque, 'description'),
      esPunto,
      coordenadas:
        esPunto && Number.isFinite(latitude) && Number.isFinite(longitude)
          ? { latitude, longitude }
          : undefined,
    };
  });
}

function mayusculaInicial(texto: string) {
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

// "Nº3 Punto Verde Predio municipal" → { numero: 3, detalle: "Predio municipal" }
function leerNombre(nombre: string) {
  const resultado = nombre.match(/^n\s*[º°o]\s*(\d+)\s*(.*)$/i);
  if (!resultado) {
    return undefined;
  }
  const detalle = resultado[2].replace(/^punto\s+verde\s*/i, '').trim();
  return { numero: Number(resultado[1]), detalle: mayusculaInicial(detalle) };
}

function leerMateriales(descripcion: string) {
  const texto = normalizar(descripcion);
  return MATERIALES.filter(([patron]) => patron.test(texto)).map(([, material]) => material);
}

function principal() {
  const rutaKmz = process.argv[2] ?? KMZ_POR_DEFECTO;
  const marcas = leerMarcas(rutaKmz);

  const puntos: Lugar[] = [];
  const idsUsados = new Set<string>();
  const excluidos: string[] = [];
  const sinMateriales: string[] = [];

  for (const marca of marcas) {
    const numerado = leerNombre(marca.nombre);
    const incluidoAMano = INCLUIR_ADEMAS.includes(normalizar(marca.nombre));
    if (!marca.esPunto || !marca.coordenadas || (!numerado && !incluidoAMano)) {
      excluidos.push(marca.nombre);
      continue;
    }

    let id = numerado
      ? `pv-${String(numerado.numero).padStart(2, '0')}`
      : `pv-${normalizar(marca.nombre)
          .replace(/^punto verde\s*/, '')
          .replace(/\W+/g, '-')}`;
    // En el KMZ hay números repetidos (dos "Nº20"): el segundo queda como pv-20-b
    for (let letra = 98; idsUsados.has(id); letra++) {
      id = `${id.replace(/-[a-z]$/, '')}-${String.fromCharCode(letra)}`;
    }
    idsUsados.add(id);

    const nombre = numerado
      ? `Punto verde N° ${numerado.numero}${numerado.detalle ? `: ${numerado.detalle}` : ''}`
      : mayusculaInicial(marca.nombre.toLowerCase()).replace(
          /^Punto verde (\w)/,
          (_, letra) => `Punto verde ${letra.toUpperCase()}`,
        );

    const materiales = leerMateriales(marca.descripcion);
    if (materiales.length === 0) {
      sinMateriales.push(nombre);
    }

    puntos.push({
      id,
      nombre,
      categoriaId: 'puntos-verdes',
      descripcion: 'Punto verde de la comuna de Quinchao para dejar residuos reciclables.',
      materiales: materiales.length > 0 ? materiales : undefined,
      // Versión en inglés. El detalle del nombre ("Predio municipal", "Escuela") se deja
      // como viene porque son nombres de lugares de la comuna.
      en: {
        nombre: nombre
          .replace(/^Punto verde N° /, 'Recycling point No. ')
          .replace(/^Punto verde /, 'Recycling point '),
        descripcion:
          'Recycling point in the Quinchao commune where you can drop off recyclable waste.',
      },
      destacado: false,
      coordenadas: marca.coordenadas,
      // Las coordenadas vienen del levantamiento de la Municipalidad
      ubicacionConfirmada: true,
    });
  }

  puntos.sort((a, b) => a.id.localeCompare(b.id, 'es', { numeric: true }));
  writeFileSync(SALIDA, `${JSON.stringify(puntos, null, 2)}\n`);

  console.log(`Listo: ${puntos.length} puntos verdes escritos en ${SALIDA}`);
  console.log(
    `  Sin materiales en la descripción: ${sinMateriales.length} ${sinMateriales.join(' | ')}`,
  );
  console.log(`  Dejados fuera (${excluidos.length}), revísalos en el KMZ:`);
  for (const nombre of excluidos) {
    console.log(`    - ${nombre}`);
  }
}

try {
  principal();
} catch (error: unknown) {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
}
