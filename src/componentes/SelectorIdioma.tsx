import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Icono } from '@/componentes/Icono';
import { IDIOMAS } from '@/constantes/textos';
import { BORDES, COLORES, ESPACIOS, ICONO, RADIOS, TIPOGRAFIA } from '@/constantes/tema';
import { useIdioma } from '@/hooks/useIdioma';

// Píldora "ES | EN" del encabezado de Inicio. El idioma activo queda en azul
// y basta un toque en el otro para cambiar toda la app (la elección queda guardada).
export function SelectorIdioma() {
  const { idioma, cambiarIdioma, t } = useIdioma();

  return (
    <View
      style={estilos.contenedor}
      accessibilityRole="radiogroup"
      accessibilityLabel={t.idioma.cambiar}
    >
      <View style={estilos.icono}>
        <Icono nombre="idioma" tamano={ICONO.pequeno} color={COLORES.textoSecundario} />
      </View>
      {IDIOMAS.map((opcion) => {
        const activo = opcion.id === idioma;
        return (
          <Pressable
            key={opcion.id}
            style={[estilos.opcion, activo && estilos.opcionActiva]}
            onPress={() => cambiarIdioma(opcion.id)}
            hitSlop={{ top: ESPACIOS.s, bottom: ESPACIOS.s }}
            accessibilityRole="radio"
            accessibilityState={{ checked: activo }}
            // Se lee en su propio idioma ("Español", "English"), como es costumbre
            accessibilityLabel={opcion.nombre}
            accessibilityLanguage={opcion.id}
          >
            <Text style={[estilos.texto, activo && estilos.textoActivo]}>{opcion.corto}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    padding: 3,
    borderRadius: RADIOS.circulo,
    borderWidth: BORDES.tarjeta,
    borderColor: COLORES.borde,
    backgroundColor: COLORES.superficie,
  },
  icono: {
    paddingLeft: ESPACIOS.s - 2,
    paddingRight: 2,
  },
  opcion: {
    minWidth: 40,
    alignItems: 'center',
    paddingHorizontal: ESPACIOS.s + 2,
    paddingVertical: ESPACIOS.xs + 2,
    borderRadius: RADIOS.circulo,
  },
  opcionActiva: {
    backgroundColor: COLORES.primario,
  },
  texto: {
    ...TIPOGRAFIA.boton,
    color: COLORES.textoSecundario,
  },
  textoActivo: {
    color: COLORES.sobrePrimario,
  },
});
