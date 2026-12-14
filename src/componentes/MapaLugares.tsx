import { StyleSheet } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

import { obtenerCategoria } from '@/constantes/categorias';
import { REGION_QUINCHAO } from '@/constantes/mapa';
import type { Lugar } from '@/tipos/lugar';
import { useIdioma } from '@/hooks/useIdioma';
import { tieneUbicacion } from '@/utilidades/datosLugar';

type Props = {
  lugares: Lugar[];
  alAbrirLugar: (lugar: Lugar) => void;
};

export function MapaLugares({ lugares, alAbrirLugar }: Props) {
  const { t, lineaSecundaria, nombreLugar } = useIdioma();

  return (
    <MapView style={StyleSheet.absoluteFill} initialRegion={REGION_QUINCHAO}>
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
