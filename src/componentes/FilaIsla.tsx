import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ContenedorIcono } from '@/componentes/ContenedorIcono';
import { Icono } from '@/componentes/Icono';
import type { Isla } from '@/constantes/islas';
import { BORDES, COLORES, ESPACIOS, ICONO, RADIOS, TIPOGRAFIA } from '@/constantes/tema';

type Props = {
  isla: Isla;
  cantidadLugares: number;
  alPresionar: () => void;
};

// Resultado de búsqueda para una isla: al tocarlo se abre el mapa centrado en ella
export function FilaIsla({ isla, cantidadLugares, alPresionar }: Props) {
  return (
    <Pressable
      style={estilos.fila}
      onPress={alPresionar}
      accessibilityRole="button"
      accessibilityLabel={`Ver ${isla.nombre} en el mapa`}
    >
      <ContenedorIcono nombre="mapa" tamano={44} />
      <View style={estilos.contenido}>
        <Text style={estilos.nombre} numberOfLines={1}>
          {isla.nombre}
        </Text>
        <Text style={estilos.detalle} numberOfLines={1}>
          {cantidadLugares === 0
            ? 'Aún sin lugares · ver en el mapa'
            : cantidadLugares === 1
              ? '1 lugar · ver en el mapa'
              : `${cantidadLugares} lugares · ver en el mapa`}
        </Text>
      </View>
      <Icono nombre="flecha" tamano={ICONO.pequeno + 2} color={COLORES.primario} />
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  fila: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: ESPACIOS.m,
    padding: ESPACIOS.m,
    borderRadius: RADIOS.tarjeta,
    borderWidth: BORDES.tarjeta,
    borderColor: COLORES.primario,
    backgroundColor: COLORES.primarioSuave,
  },
  contenido: {
    flex: 1,
    gap: 2,
  },
  nombre: {
    ...TIPOGRAFIA.titulo3,
    color: COLORES.texto,
  },
  detalle: {
    ...TIPOGRAFIA.pequeno,
    color: COLORES.textoSecundario,
  },
});
