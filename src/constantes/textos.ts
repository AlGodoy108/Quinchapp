// TEXTOS DE LA APP EN CADA IDIOMA
// Todo texto que se ve en pantalla sale de aquí. En los componentes se usa así:
//   const { t } = useIdioma();
//   <Text>{t.inicio.verMapa}</Text>
// "en" tiene el tipo de "es": si agregas un texto en español y olvidas el inglés,
// el typecheck (npm run typecheck) avisa.

import type { IdCategoria } from '@/tipos/lugar';

export type Idioma = 'es' | 'en';

// Opciones del selector de idioma, en el orden en que se muestran
export const IDIOMAS: { id: Idioma; corto: string; nombre: string }[] = [
  { id: 'es', corto: 'ES', nombre: 'Español' },
  { id: 'en', corto: 'EN', nombre: 'English' },
];

const es = {
  idioma: {
    cambiar: 'Cambiar idioma',
  },
  pestanas: {
    inicio: 'Inicio',
    mapa: 'Mapa',
    categorias: 'Categorías',
    lugares: 'Lugares',
  },
  general: {
    detalle: 'Detalle',
    volver: 'Volver',
    verTodosLosLugares: 'Ver todos los lugares',
    imagenPudu: 'Pudú triste sentado',
    cantidadLugares: (cantidad: number) => `${cantidad} ${cantidad === 1 ? 'lugar' : 'lugares'}`,
  },
  inicio: {
    logo: 'Logo de la Municipalidad de Quinchao',
    saludo: 'Mi Comuna',
    cercaDeTi: 'Cerca de ti',
    adondeIr: '¿A dónde ir en Quinchao?',
    verMapa: 'Ver el mapa',
    categorias: 'Categorías',
    verTodas: 'Ver todas',
    destacados: 'Destacados',
    verMas: 'Ver más',
    sinDestacadosTitulo: 'Pronto habrá lugares destacados',
    sinDestacadosDescripcion: 'Mientras tanto, explora las categorías o el mapa.',
  },
  buscador: {
    guia: 'Buscar categoría o lugar',
    etiqueta: 'Buscar por categoría o nombre',
    borrar: 'Borrar búsqueda',
  },
  busqueda: {
    todos: 'Todos los lugares',
    resultados: (cantidad: number) => `${cantidad} ${cantidad === 1 ? 'resultado' : 'resultados'}`,
    sinResultadosTitulo: 'No encontramos lugares',
    sinResultadosDescripcion: 'Prueba con otra palabra o elige otra categoría.',
    quitarFiltros: 'Quitar filtros',
  },
  filtros: {
    todas: 'Todas',
  },
  lugares: {
    quitarFiltro: (filtro: string) => `Quitar filtro ${filtro}`,
    sinResultadosTitulo: 'No encontramos lugares',
    sinResultadosDescripcion: (filtro: string) =>
      `No hay resultados para ${filtro}. Prueba con otra palabra o categoría.`,
    vacioTitulo: 'Aún no hay lugares',
    vacioDescripcion: 'Estamos reuniendo la información de Quinchao. Vuelve pronto.',
  },
  mapa: {
    vacioTitulo: 'No hay lugares para mostrar aquí',
    vacioSinLugares: 'Todavía no hay lugares registrados en esta categoría.',
    vacioSinUbicacion: 'Los lugares de esta categoría aún no tienen ubicación confirmada.',
    verEnLista: 'Verlos en la lista',
    sinUbicacion: (cantidad: number) =>
      cantidad === 1
        ? '1 lugar aún no tiene ubicación y no aparece en el mapa.'
        : `${cantidad} lugares aún no tienen ubicación y no aparecen en el mapa.`,
    soloCelular: 'El mapa solo se ve en el celular con Expo Go.',
    webVacioTitulo: 'No hay lugares para mostrar',
    mapaDe: (nombre: string) => `Mapa con la ubicación de ${nombre}`,
  },
  // Búsqueda de islas y avisos del mapa al elegir una isla (los nombres de islas no se traducen)
  islas: {
    verEnMapa: (isla: string) => `Ver ${isla} en el mapa`,
    detalleFila: (cantidad: number) =>
      cantidad === 0
        ? 'Aún sin lugares · ver en el mapa'
        : `${cantidad} ${cantidad === 1 ? 'lugar' : 'lugares'} · ver en el mapa`,
    lugaresEn: (cantidad: number, isla: string) =>
      `${cantidad} ${cantidad === 1 ? 'lugar' : 'lugares'} en ${isla}`,
    sinLugares: (isla: string) => `Aún no hay lugares registrados en ${isla}.`,
    sinLugaresCategoria: (isla: string) => `No hay lugares de esta categoría en ${isla}.`,
    verTodaLaComuna: 'Ver toda la comuna',
  },
  ficha: {
    noEncontradoTitulo: 'Lugar no encontrado',
    noEncontradoMensaje: 'No encontramos este lugar',
    noEncontradoDescripcion: 'Puede que se haya eliminado o que el enlace no sea correcto.',
    recibe: (materiales: string) => `Recibe: ${materiales}`,
    ubicacion: 'Ubicación',
    ubicacionAproximada: 'Ubicación sin confirmar: el punto en el mapa es aproximado.',
    comoLlegar: 'Cómo llegar',
    ubicacionNoDisponible: 'Ubicación no disponible',
    fotos: 'Fotos',
    fotoDe: (nombre: string) => `Foto de ${nombre}`,
    sinFotoDe: (nombre: string) => `${nombre} todavía no tiene foto`,
    informacionGeneral: 'Información general',
    // Solo se muestra en inglés, cuando el lugar no tiene su información traducida
    soloEnEspanol: '',
    estrellas: (valor: string) => `${valor} estrellas`,
  },
  contacto: {
    titulo: 'Contacto comercial',
    llamar: 'Llamar',
    whatsapp: 'WhatsApp',
    correo: 'Correo',
    sitioWeb: 'Sitio web',
    redSocial: 'Red social',
  },
  // Mensajes que se muestran en lugar del dato faltante (iguales al Figma)
  pendientes: {
    descripcion: 'Aún no tenemos una descripción de este lugar.',
    horario: 'Horario por confirmar',
    contacto: 'Contacto pendiente de confirmar',
    direccion: 'Dirección por confirmar',
    ubicacion: 'Ubicación sin confirmar',
    sinUbicacion: 'Este lugar todavía no tiene ubicación en el mapa',
    foto: 'Foto no disponible',
    estrellas: 'Sin calificación',
    precio: 'Precio por confirmar',
  },
  noEncontrada: {
    titulo: 'Página no encontrada',
    etiqueta: 'Error 404',
    mensaje: '¡Ups! Te perdiste',
    descripcion:
      'La página que buscas no existe o cambió de lugar. Vuelve al inicio para seguir descubriendo Quinchao.',
    volverAlInicio: 'Volver al inicio',
  },
  categorias: {
    camping: 'Camping',
    cabanas: 'Cabañas',
    hoteles: 'Hoteles',
    departamentos: 'Apart hotel y departamentos',
    hospedaje: 'Hospedaje',
    restaurantes: 'Restaurantes',
    'venta-comida': 'Venta de comida',
    'lugares-turisticos': 'Lugares turísticos',
    excursiones: 'Islas y excursiones',
    artesania: 'Artesanía',
    'fiestas-eventos': 'Fiestas y eventos',
    transporte: 'Transporte',
    'puntos-verdes': 'Puntos verdes',
  } satisfies Record<IdCategoria, string>,
  // Los datos guardan los materiales en español: aquí se traducen al mostrarlos
  materiales: {} as Record<string, string>,
};

export type Textos = typeof es;

const en: Textos = {
  idioma: {
    cambiar: 'Change language',
  },
  pestanas: {
    inicio: 'Home',
    mapa: 'Map',
    categorias: 'Categories',
    lugares: 'Places',
  },
  general: {
    detalle: 'Details',
    volver: 'Back',
    verTodosLosLugares: 'See all places',
    imagenPudu: 'Sad pudu sitting down',
    cantidadLugares: (cantidad) => `${cantidad} ${cantidad === 1 ? 'place' : 'places'}`,
  },
  inicio: {
    logo: 'Municipality of Quinchao logo',
    saludo: 'Welcome to',
    cercaDeTi: 'Near you',
    adondeIr: 'Where to go in Quinchao?',
    verMapa: 'See the map',
    categorias: 'Categories',
    verTodas: 'See all',
    destacados: 'Featured',
    verMas: 'See more',
    sinDestacadosTitulo: 'Featured places coming soon',
    sinDestacadosDescripcion: 'In the meantime, explore the categories or the map.',
  },
  buscador: {
    guia: 'Search a category or place',
    etiqueta: 'Search by category or name',
    borrar: 'Clear search',
  },
  busqueda: {
    todos: 'All places',
    resultados: (cantidad) => `${cantidad} ${cantidad === 1 ? 'result' : 'results'}`,
    sinResultadosTitulo: 'No places found',
    sinResultadosDescripcion: 'Try another word or choose another category.',
    quitarFiltros: 'Clear filters',
  },
  filtros: {
    todas: 'All',
  },
  lugares: {
    quitarFiltro: (filtro) => `Remove filter ${filtro}`,
    sinResultadosTitulo: 'No places found',
    sinResultadosDescripcion: (filtro) =>
      `There are no results for ${filtro}. Try another word or category.`,
    vacioTitulo: 'No places yet',
    vacioDescripcion: 'We are gathering information about Quinchao. Check back soon.',
  },
  mapa: {
    vacioTitulo: 'Nothing to show here',
    vacioSinLugares: 'There are no places in this category yet.',
    vacioSinUbicacion: 'The places in this category do not have a confirmed location yet.',
    verEnLista: 'See them in the list',
    sinUbicacion: (cantidad) =>
      cantidad === 1
        ? '1 place has no location yet and is not shown on the map.'
        : `${cantidad} places have no location yet and are not shown on the map.`,
    soloCelular: 'The map is only shown on a phone with Expo Go.',
    webVacioTitulo: 'No places to show',
    mapaDe: (nombre) => `Map showing the location of ${nombre}`,
  },
  islas: {
    verEnMapa: (isla) => `See ${isla} on the map`,
    detalleFila: (cantidad) =>
      cantidad === 0
        ? 'No places yet · see on the map'
        : `${cantidad} ${cantidad === 1 ? 'place' : 'places'} · see on the map`,
    lugaresEn: (cantidad, isla) => `${cantidad} ${cantidad === 1 ? 'place' : 'places'} on ${isla}`,
    sinLugares: (isla) => `There are no places registered on ${isla} yet.`,
    sinLugaresCategoria: (isla) => `There are no places in this category on ${isla}.`,
    verTodaLaComuna: 'See the whole commune',
  },
  ficha: {
    noEncontradoTitulo: 'Place not found',
    noEncontradoMensaje: 'We could not find this place',
    noEncontradoDescripcion: 'It may have been removed, or the link may be wrong.',
    recibe: (materiales) => `Accepts: ${materiales}`,
    ubicacion: 'Location',
    ubicacionAproximada: 'Location not confirmed: the point on the map is approximate.',
    comoLlegar: 'Get directions',
    ubicacionNoDisponible: 'Location not available',
    fotos: 'Photos',
    fotoDe: (nombre) => `Photo of ${nombre}`,
    sinFotoDe: (nombre) => `${nombre} has no photo yet`,
    informacionGeneral: 'General information',
    soloEnEspanol: 'Some details about this place are only available in Spanish.',
    estrellas: (valor) => `${valor} stars`,
  },
  contacto: {
    titulo: 'Business contact',
    llamar: 'Call',
    whatsapp: 'WhatsApp',
    correo: 'Email',
    sitioWeb: 'Website',
    redSocial: 'Social media',
  },
  pendientes: {
    descripcion: 'We do not have a description of this place yet.',
    horario: 'Opening hours to be confirmed',
    contacto: 'Contact details to be confirmed',
    direccion: 'Address to be confirmed',
    ubicacion: 'Location not confirmed',
    sinUbicacion: 'This place does not have a location on the map yet',
    foto: 'Photo not available',
    estrellas: 'No rating yet',
    precio: 'Price to be confirmed',
  },
  noEncontrada: {
    titulo: 'Page not found',
    etiqueta: 'Error 404',
    mensaje: 'Oops! You got lost',
    descripcion:
      'The page you are looking for does not exist or has moved. Go back home to keep discovering Quinchao.',
    volverAlInicio: 'Back to home',
  },
  categorias: {
    camping: 'Camping',
    cabanas: 'Cabins',
    hoteles: 'Hotels',
    departamentos: 'Aparthotels and apartments',
    hospedaje: 'Guesthouses',
    restaurantes: 'Restaurants',
    'venta-comida': 'Food stalls',
    'lugares-turisticos': 'Sights',
    excursiones: 'Islands and tours',
    artesania: 'Handicrafts',
    'fiestas-eventos': 'Festivals and events',
    transporte: 'Transport',
    'puntos-verdes': 'Recycling points',
  },
  materiales: {
    'Botellas plásticas': 'Plastic bottles',
    'Latas de aluminio': 'Aluminum cans',
    Vidrio: 'Glass',
    Papel: 'Paper',
    Cartón: 'Cardboard',
    'Residuos orgánicos': 'Organic waste',
  },
};

export const TEXTOS: Record<Idioma, Textos> = { es, en };
