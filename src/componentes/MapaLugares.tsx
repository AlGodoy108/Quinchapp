import { useEffect, useRef } from 'react';
import { StyleSheet } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

import { obtenerCategoria } from '@/constantes/categorias';
import { REGION_QUINCHAO } from '@/constantes/mapa';
import { useIdioma } from '@/hooks/useIdioma';
import type { Lugar, RegionMapa } from '@/tipos/lugar';
import { tieneUbicacion } from '@/utilidades/datosLugar';

type Props = {
  lugares: Lugar[];
  alAbrirLugar: (lugar: Lugar) => void;
  // Zona a la que se mueve el mapa (ej. la isla buscada). Sin enfoque se ve toda la comuna.
  enfoque?: RegionMapa;
  // Solo lo usa la versión web (lista) cuando no hay lugares
  textoVacio?: string;
};

export function MapaLugares({ lugares, alAbrirLugar, enfoque }: Props) {
  const { t, lineaSecundaria, nombreLugar } = useIdioma();
  const mapa = useRef<MapView>(null);

  // Al elegir otra isla el mapa se desplaza hasta ella
  useEffect(() => {
    mapa.current?.animateToRegion(enfoque ?? REGION_QUINCHAO, 600);
  }, [enfoque]);

  return (
    <MapView ref={mapa} style={StyleSheet.absoluteFill} initialRegion={enfoque ?? REGION_QUINCHAO}>
      {lugares.filter(tieneUbicacion).map((lugar) => {
        const sinConfirmar = lugar.ubicacionConfirmada === false;
        const horario = lineaSecundaria(lugar);

        return (
          <Marker
            key={lugar.id}
            coordinate={lugar.coordenadas}
            title={nombreLugar(lugar)}
            description={sinConfirmar ? `${t.pendientes.ubicacion} · ${horario}` : horario}
            pinColor={obtenerCategoria(lugar.categoriaId)?.colorMapa}
            // Los puntos con ubicación aproximada se ven más claros
            opacity={sinConfirmar ? 0.55 : 1}
            onCalloutPress={() => alAbrirLugar(lugar)}
          />
        );
      })}
    </MapView>
  );
}
