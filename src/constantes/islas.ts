import type { RegionMapa } from '@/tipos/lugar';

export type Isla = {
  id: string;
  nombre: string;
  // Zona del mapa que se muestra al elegir la isla (centro y tamaño, de OpenStreetMap)
  region: RegionMapa;
  // Palabras de la dirección de un lugar que indican que está en esta isla (sin tildes)
  localidades: string[];
};

// Islas de la comuna de Quinchao. Achao y Villa Quinchao están en Isla Quinchao.
export const ISLAS: Isla[] = [
  {
    id: 'quinchao',
    nombre: 'Isla Quinchao',
    region: {
      latitude: -42.4845,
      longitude: -73.5235,
      latitudeDelta: 0.407,
      longitudeDelta: 0.407,
    },
    localidades: ['quinchao', 'achao', 'conab', 'putique'],
  },
  {
    id: 'alao',
    nombre: 'Isla Alao',
    region: { latitude: -42.5995, longitude: -73.295, latitudeDelta: 0.102, longitudeDelta: 0.102 },
    localidades: ['alao'],
  },
  {
    id: 'apiao',
    nombre: 'Isla Apiao',
    region: { latitude: -42.595, longitude: -73.2195, latitudeDelta: 0.105, longitudeDelta: 0.105 },
    localidades: ['apiao'],
  },
  {
    id: 'caguach',
    nombre: 'Isla Caguach',
    region: { latitude: -42.488, longitude: -73.2705, latitudeDelta: 0.078, longitudeDelta: 0.078 },
    localidades: ['caguach'],
  },
  {
    id: 'chaulinec',
    nombre: 'Isla Chaulinec',
    region: { latitude: -42.6435, longitude: -73.295, latitudeDelta: 0.189, longitudeDelta: 0.189 },
    localidades: ['chaulinec'],
  },
  {
    id: 'linlin',
    nombre: 'Isla Linlín',
    region: { latitude: -42.3885, longitude: -73.437, latitudeDelta: 0.07, longitudeDelta: 0.07 },
    localidades: ['linlin'],
  },
  {
    id: 'llingua',
    nombre: 'Isla Llingua',
    region: { latitude: -42.431, longitude: -73.444, latitudeDelta: 0.06, longitudeDelta: 0.06 },
    localidades: ['llingua'],
  },
  {
    id: 'meulin',
    nombre: 'Isla Meulín',
    region: { latitude: -42.414, longitude: -73.3145, latitudeDelta: 0.095, longitudeDelta: 0.095 },
    localidades: ['meulin'],
  },
  {
    id: 'quenac',
    nombre: 'Isla Quenac',
    region: {
      latitude: -42.4715,
      longitude: -73.3395,
      latitudeDelta: 0.121,
      longitudeDelta: 0.121,
    },
    localidades: ['quenac'],
  },
  {
    id: 'teuquelin',
    nombre: 'Isla Teuquelín',
    region: { latitude: -42.4605, longitude: -73.244, latitudeDelta: 0.03, longitudeDelta: 0.03 },
    localidades: ['teuquelin'],
  },
];

export function obtenerIsla(id: string | undefined) {
  return ISLAS.find((isla) => isla.id === id);
}
