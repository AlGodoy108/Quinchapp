import type { NombreIcono } from '@/constantes/iconos';

// Las 12 categorías de la columna "categoria" del Excel de oferta turística,
// más los puntos verdes, que vienen del KMZ de la Municipalidad
export type IdCategoria =
  | 'camping'
  | 'cabanas'
  | 'hoteles'
  | 'departamentos'
  | 'hospedaje'
  | 'restaurantes'
  | 'venta-comida'
  | 'lugares-turisticos'
  | 'excursiones'
  | 'artesania'
  | 'fiestas-eventos'
  | 'transporte'
  | 'puntos-verdes';

export type Categoria = {
  id: IdCategoria;
  // El nombre visible está en src/constantes/textos.ts (categorias), en cada idioma
  icono: NombreIcono;
  colorMapa: string;
  // false en categorías que no son negocios (ej. puntos verdes): la ficha no muestra
  // precio, calificación ni contacto comercial
  comercial?: boolean;
};

export type Coordenadas = {
  latitude: number;
  longitude: number;
};

// Zona visible del mapa: centro y cuánto se ve alrededor (en grados)
export type RegionMapa = Coordenadas & {
  latitudeDelta: number;
  longitudeDelta: number;
};

export type Contacto = {
  telefono?: string;
  whatsapp?: string;
  email?: string;
  sitioWeb?: string;
  redesSociales?: string;
};

// Los datos reales vienen incompletos (celdas vacías, "Consultar", "Sin dirección publicada").
// Por eso todo lo que puede faltar es opcional: las pantallas deben mostrar un aviso
// en vez de dejar huecos. Revisa src/utilidades/datosLugar.ts antes de usar estos campos.
export type Lugar = {
  id: string;
  nombre: string;
  categoriaId: IdCategoria;
  // Ej. "Hotel boutique" dentro de Hoteles
  subcategoria?: string;
  descripcion?: string;
  horario?: string;
  // Precio de referencia tal como viene del Excel (ej. "$45.000 por noche (referencial)")
  precio?: string;
  capacidad?: string;
  // Servicios del lugar (en el Excel van separados por ";")
  servicios?: string[];
  // Solo puntos verdes: lo que se puede reciclar ahí (ej. "Vidrio", "Latas de aluminio")
  materiales?: string[];
  estrellas?: number;
  destacado: boolean;
  // URL de la foto. Si falta o no carga, se muestra la imagen del pudú
  foto?: string;
  direccion?: string;
  contacto?: Contacto;
  coordenadas?: Coordenadas;
  // false cuando las coordenadas son aproximadas o vienen de una fuente "Por verificar"
  ubicacionConfirmada?: boolean;
  // Versión en inglés de los textos del lugar. Lo que falte se muestra en español.
  en?: {
    nombre?: string;
    descripcion?: string;
    subcategoria?: string;
    horario?: string;
  };
};
