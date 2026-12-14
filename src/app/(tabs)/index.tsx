import { router } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Buscador } from '@/componentes/Buscador';
import { CirculoCategoria } from '@/componentes/CirculoCategoria';
import { EstadoVacio } from '@/componentes/EstadoVacio';
import { EncabezadoSeccion } from '@/componentes/EncabezadoSeccion';
import { Icono } from '@/componentes/Icono';
import { SelectorIdioma } from '@/componentes/SelectorIdioma';
import { TarjetaLugar } from '@/componentes/TarjetaLugar';
import { CATEGORIAS } from '@/constantes/categorias';
import { COLORES, ESPACIOS, ICONO, RADIOS, TIPOGRAFIA } from '@/constantes/tema';
import { useIdioma } from '@/hooks/useIdioma';
import { obtenerLugaresDestacados } from '@/servicios/lugares';

export default function PantallaInicio() {
  const margenes = useSafeAreaInsets();
  const destacados = obtenerLugaresDestacados();
  const { t } = useIdioma();

  return (
    <ScrollView
      style={estilos.pantalla}
      contentContainerStyle={[estilos.contenido, { paddingTop: margenes.top + ESPACIOS.m }]}
      keyboardShouldPersistTaps="handled"
    >
      <View style={estilos.bloque}>
        {/* Fila superior: logo y selector de idioma, a la vista apenas se abre la app */}
        <View style={estilos.filaSuperior}>
          <Image
            source={require('../../../assets/imagenes/logo-municipalidad-horizontal.png')}
            style={estilos.logo}
            resizeMode="contain"
            accessibilityLabel={t.inicio.logo}
          />
          <SelectorIdioma />
        </View>
        <Text style={estilos.subtitulo}>{t.inicio.saludo}</Text>
        <Text style={estilos.titulo}>Quinchao</Text>
      </View>

      <View style={estilos.bloque}>
        <Buscador alPresionar={() => router.push('/buscar')} />
      </View>

      <View style={estilos.bloque}>
        <Pressable
          style={estilos.banner}
          onPress={() => router.navigate('/mapa')}
          accessibilityRole="button"
        >
          <Text style={estilos.etiquetaBanner}>{t.inicio.cercaDeTi}</Text>
          <Text style={estilos.tituloBanner}>{t.inicio.adondeIr}</Text>
          <View style={estilos.botonBanner}>
            <Text style={estilos.textoBotonBanner}>{t.inicio.verMapa}</Text>
            <Icono
              nombre="flechaDerecha"
              tamano={ICONO.pequeno + 2}
              color={COLORES.sobreSecundario}
            />
          </View>
        </Pressable>
      </View>

      <EncabezadoSeccion
        titulo={t.inicio.categorias}
        textoAccion={t.inicio.verTodas}
        alPresionarAccion={() => router.navigate('/categorias')}
      />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={estilos.carrusel}
        style={estilos.separacion}
      >
        {CATEGORIAS.map((categoria) => (
          <CirculoCategoria
            key={categoria.id}
            categoria={categoria}
            alPresionar={() =>
              router.navigate({
                pathname: '/lugares',
                params: { categoria: categoria.id, busqueda: '' },
              })
            }
          />
        ))}
      </ScrollView>

      <EncabezadoSeccion
        titulo={t.inicio.destacados}
        textoAccion={t.inicio.verMas}
        alPresionarAccion={() =>
          router.navigate({ pathname: '/lugares', params: { categoria: '', busqueda: '' } })
        }
      />
      {destacados.length === 0 ? (
        <View style={estilos.bloque}>
          <EstadoVacio
            compacto
            titulo={t.inicio.sinDestacadosTitulo}
            descripcion={t.inicio.sinDestacadosDescripcion}
          />
        </View>
      ) : (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={estilos.carruselTarjetas}
        >
          {destacados.map((lugar) => (
            <TarjetaLugar
              key={lugar.id}
              lugar={lugar}
              alPresionar={() => router.push({ pathname: '/lugar/[id]', params: { id: lugar.id } })}
            />
          ))}
        </ScrollView>
      )}
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: COLORES.fondo,
  },
  contenido: {
    paddingBottom: ESPACIOS.xxl,
  },
  bloque: {
    paddingHorizontal: ESPACIOS.xxl,
    marginBottom: ESPACIOS.xl,
  },
  filaSuperior: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: ESPACIOS.m,
    marginBottom: ESPACIOS.l,
  },
  logo: {
    // Proporción del logo horizontal (600 × 197)
    width: 158,
    height: 52,
  },
  subtitulo: {
    ...TIPOGRAFIA.cuerpo,
    color: COLORES.textoSecundario,
  },
  titulo: {
    ...TIPOGRAFIA.titulo1,
    color: COLORES.primario,
  },
  banner: {
    gap: ESPACIOS.s,
    padding: ESPACIOS.xl,
    borderRadius: RADIOS.tarjeta,
    backgroundColor: COLORES.primario,
  },
  etiquetaBanner: {
    ...TIPOGRAFIA.etiqueta,
    color: COLORES.sobrePrimario,
  },
  tituloBanner: {
    ...TIPOGRAFIA.titulo2,
    color: COLORES.sobrePrimario,
  },
  botonBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: ESPACIOS.s,
    marginTop: ESPACIOS.s,
    paddingHorizontal: ESPACIOS.l,
    paddingVertical: ESPACIOS.m,
    borderRadius: RADIOS.boton,
    backgroundColor: COLORES.secundario,
  },
  textoBotonBanner: {
    ...TIPOGRAFIA.boton,
    color: COLORES.sobreSecundario,
  },
  separacion: {
    marginBottom: ESPACIOS.xxl,
  },
  carrusel: {
    gap: ESPACIOS.xs,
    paddingHorizontal: ESPACIOS.l,
  },
  carruselTarjetas: {
    gap: ESPACIOS.m,
    paddingHorizontal: ESPACIOS.xxl,
  },
});
