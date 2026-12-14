import { useContext } from 'react';

import { ContextoIdioma } from '@/componentes/ProveedorIdioma';
import type { IdCategoria, Lugar } from '@/tipos/lugar';
import { textoONada } from '@/utilidades/datosLugar';

type CampoTraducible = 'nombre' | 'descripcion' | 'subcategoria' | 'horario';

// Idioma actual, sus textos (t) y la función para cambiarlo.
// Además trae ayudas para mostrar los datos de los lugares en el idioma elegido.
export function useIdioma() {
  const contexto = useContext(ContextoIdioma);
  if (!contexto) {
    throw new Error('useIdioma debe usarse dentro de <ProveedorIdioma>.');
  }
  const { idioma, t } = contexto;

  const nombreCategoria = (id: IdCategoria | string | undefined) =>
    id && id in t.categorias ? t.categorias[id as IdCategoria] : '';

  const nombreMaterial = (material: string) => t.materiales[material] ?? material;

  // Usa la versión en inglés del dato si existe; si no, la original en español
  const textoLugar = (lugar: Lugar, campo: CampoTraducible) =>
    (idioma === 'en' ? textoONada(lugar.en?.[campo]) : undefined) ?? lugar[campo];

  const nombreLugar = (lugar: Lugar) => textoLugar(lugar, 'nombre') ?? lugar.nombre;

  const materiales = (lugar: Lugar) =>
    (lugar.materiales ?? []).filter((material) => textoONada(material)).map(nombreMaterial);

  // Segunda línea de las filas y del globo del mapa: qué recibe un punto verde, o el horario
  const lineaSecundaria = (lugar: Lugar) => {
    const lista = materiales(lugar);
    if (lista.length > 0) {
      return t.ficha.recibe(lista.join(', '));
    }
    return textoONada(textoLugar(lugar, 'horario')) ?? t.pendientes.horario;
  };

  return {
    ...contexto,
    nombreCategoria,
    nombreMaterial,
    nombreLugar,
    textoLugar,
    materiales,
    lineaSecundaria,
  };
}
