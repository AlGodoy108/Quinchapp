import { router, Stack } from 'expo-router';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Boton } from '@/componentes/Boton';
import { BORDES, COLORES, ESPACIOS, RADIOS, TIPOGRAFIA } from '@/constantes/tema';
import { useIdioma } from '@/hooks/useIdioma';

// Se muestra cuando se abre una ruta que no existe (error 404)
export default function PantallaNoEncontrada() {
  const { t } = useIdioma();

  // Espacio de la barra de navegación del teléfono: es más alto con botones y casi nada con gestos
  const margenes = useSafeAreaInsets();
  return (
    <ScrollView
      style={estilos.pantalla}
      contentContainerStyle={[estilos.contenido, { paddingBottom: margenes.bottom + ESPACIOS.xxl }]}
    >
      <Stack.Screen options={{ title: t.noEncontrada.titulo }} />

      <View style={estilos.tarjetaImagen}>
        <Image
          source={require('../../assets/Base/Pudu-404.jpg')}
          style={estilos.imagen}
          resizeMode="contain"
          accessibilityLabel={t.general.imagenPudu}
        />
      </View>

      <View style={estilos.textos}>
        <Text style={estilos.etiqueta}>{t.noEncontrada.etiqueta}</Text>
        <Text style={estilos.titulo}>{t.noEncontrada.mensaje}</Text>
        <Text style={estilos.descripcion}>{t.noEncontrada.descripcion}</Text>
      </View>

      <Boton texto={t.noEncontrada.volverAlInicio} alPresionar={() => router.replace('/')} />
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: COLORES.fondo,
  },
  contenido: {
    flexGrow: 1,
    justifyContent: 'center',
    gap: ESPACIOS.xxl,
    padding: ESPACIOS.xxl,
  },
  tarjetaImagen: {
    overflow: 'hidden',
    borderRadius: RADIOS.tarjeta,
    borderWidth: BORDES.tarjeta,
    borderColor: COLORES.borde,
    backgroundColor: COLORES.superficie,
  },
  imagen: {
    width: '100%',
    height: 220,
  },
  textos: {
    gap: ESPACIOS.s,
    alignItems: 'center',
  },
  etiqueta: {
    ...TIPOGRAFIA.etiqueta,
    color: COLORES.primario,
  },
  titulo: {
    ...TIPOGRAFIA.titulo1,
    color: COLORES.texto,
    textAlign: 'center',
  },
  descripcion: {
    ...TIPOGRAFIA.cuerpo,
    color: COLORES.textoSecundario,
    textAlign: 'center',
  },
});
