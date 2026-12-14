import type { Contacto, Coordenadas, Lugar } from '@/tipos/lugar';
import { normalizarTexto } from '@/utilidades/normalizarTexto';

// Textos que aparecen en la planilla cuando en realidad no hay dato
const TEXTOS_SIN_DATO = [
  'consultar',
  'sin informacion',
  'sin direccion publicada',
  'por confirmar',
  'por verificar',
  'no disponible',
  'n/a',
  '-',
];

// Devuelve el texto limpio, o undefined si está vacío o es un "Consultar"
export function textoONada(valor: string | null | undefined) {
  const limpio = valor?.trim();
  if (!limpio || TEXTOS_SIN_DATO.includes(normalizarTexto(limpio))) {
    return undefined;
  }
  return limpio;
}

export function coordenadasValidas(coordenadas: Coordenadas | undefined) {
  if (!coordenadas) {
    return false;
  }
  const { latitude, longitude } = coordenadas;
  return (
    Number.isFinite(latitude) &&
    Number.isFinite(longitude) &&
    Math.abs(latitude) <= 90 &&
    Math.abs(longitude) <= 180 &&
    // 0,0 es el valor que queda cuando la celda venía vacía
    !(latitude === 0 && longitude === 0)
  );
}

export function tieneUbicacion(lugar: Lugar): lugar is Lugar & { coordenadas: Coordenadas } {
  return coordenadasValidas(lugar.coordenadas);
}

// Agrega https:// a los enlaces que vienen sin él (ej. instagram.com/lugar)
function comoEnlace(direccion: string | undefined) {
  if (!direccion) {
    return undefined;
  }
  return /^https?:\/\//.test(direccion) ? direccion : `https://${direccion}`;
}

// Solo los dígitos y el "+" inicial, para armar los enlaces tel: y wa.me
function soloDigitos(telefono: string) {
  return telefono.replace(/[^\d+]/g, '');
}

export type TipoContacto =
  | 'telefono'
  | 'whatsapp'
  | 'correo'
  | 'sitioWeb'
  | 'instagram'
  | 'facebook'
  | 'tiktok'
  | 'youtube'
  | 'x'
  | 'linkedin'
  | 'redSocial';

export type EnlaceContacto = {
  tipo: TipoContacto;
  texto: string;
  // Lo que se lee en voz alta (número, correo o dirección completa)
  detalle: string;
  enlace: string;
};

// Cada red social se reconoce por el dominio de su enlace
const REDES_SOCIALES: { tipo: TipoContacto; texto: string; dominio: RegExp }[] = [
  { tipo: 'instagram', texto: 'Instagram', dominio: /(^|\.)(instagram\.com|instagr\.am)/ },
  { tipo: 'facebook', texto: 'Facebook', dominio: /(^|\.)(facebook\.com|fb\.com|fb\.me)/ },
  { tipo: 'tiktok', texto: 'TikTok', dominio: /(^|\.)tiktok\.com/ },
  { tipo: 'youtube', texto: 'YouTube', dominio: /(^|\.)(youtube\.com|youtu\.be)/ },
  { tipo: 'x', texto: 'X', dominio: /(^|\.)(twitter\.com|x\.com)/ },
  { tipo: 'linkedin', texto: 'LinkedIn', dominio: /(^|\.)linkedin\.com/ },
];

function dominio(enlace: string) {
  return enlace
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .split('/')[0];
}

// La celda de redes puede traer varios enlaces separados por coma, espacio o salto de línea
function enlacesRedesSociales(redesSociales: string | undefined): EnlaceContacto[] {
  if (!redesSociales) {
    return [];
  }
  return redesSociales
    .split(/[\s,;|]+/)
    .filter((parte) => parte.includes('.'))
    .map((parte) => {
      const enlace = comoEnlace(parte) as string;
      const red = REDES_SOCIALES.find(({ dominio: patron }) => patron.test(dominio(enlace)));
      return {
        tipo: red?.tipo ?? 'redSocial',
        texto: red?.texto ?? 'Red social',
        detalle: parte,
        enlace,
      };
    });
}

// Botones de contacto de la ficha, en orden: llamar, WhatsApp, redes, correo y sitio web.
// Solo aparecen los que tienen dato.
export function enlacesContacto(contacto: Contacto | undefined): EnlaceContacto[] {
  const telefono = textoONada(contacto?.telefono);
  const whatsapp = textoONada(contacto?.whatsapp) ?? telefono;
  const email = textoONada(contacto?.email);
  const sitioWeb = textoONada(contacto?.sitioWeb);
  const enlaces: EnlaceContacto[] = [];

  if (telefono) {
    enlaces.push({
      tipo: 'telefono',
      texto: 'Llamar',
      detalle: telefono,
      enlace: `tel:${soloDigitos(telefono)}`,
    });
  }
  if (whatsapp) {
    enlaces.push({
      tipo: 'whatsapp',
      texto: 'WhatsApp',
      detalle: whatsapp,
      enlace: `https://wa.me/${soloDigitos(whatsapp).replace('+', '')}`,
    });
  }
  enlaces.push(...enlacesRedesSociales(textoONada(contacto?.redesSociales)));
  if (email) {
    enlaces.push({ tipo: 'correo', texto: 'Correo', detalle: email, enlace: `mailto:${email}` });
  }
  if (sitioWeb) {
    enlaces.push({
      tipo: 'sitioWeb',
      texto: 'Sitio web',
      detalle: sitioWeb,
      enlace: comoEnlace(sitioWeb) as string,
    });
  }
  return enlaces;
}

// Segunda línea de las filas y del globo del mapa: qué recibe un punto verde, o el horario
export function lineaSecundaria(lugar: Lugar) {
  const materiales = (lugar.materiales ?? []).filter((material) => textoONada(material));
  if (materiales.length > 0) {
    return `Recibe: ${materiales.join(', ')}`;
  }
  return textoONada(lugar.horario) ?? TEXTOS_PENDIENTES.horario;
}

// Mensajes que se muestran en lugar del dato faltante (iguales al Figma)
export const TEXTOS_PENDIENTES = {
  descripcion: 'Aún no tenemos una descripción de este lugar.',
  horario: 'Horario por confirmar',
  contacto: 'Contacto pendiente de confirmar',
  direccion: 'Dirección por confirmar',
  ubicacion: 'Ubicación sin confirmar',
  sinUbicacion: 'Este lugar todavía no tiene ubicación en el mapa',
  foto: 'Foto no disponible',
  estrellas: 'Sin calificación',
  precio: 'Precio por confirmar',
};
