import { router, Stack, useLocalSearchParams } from 'expo-router';
import { Linking, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Boton } from '@/componentes/Boton';
import { EstadoVacio } from '@/componentes/EstadoVacio';
import { Estrellas } from '@/componentes/Estrellas';
import { Icono } from '@/componentes/Icono';
import { ImagenLugar } from '@/componentes/ImagenLugar';
import { MapaLugar } from '@/componentes/MapaLugar';
import { TarjetaContacto } from '@/componentes/TarjetaContacto';
import { esComercial, obtenerCategoria } from '@/constantes/categorias';
import type { NombreIcono } from '@/constantes/iconos';
import { BORDES, COLORES, ESPACIOS, ICONO, RADIOS, TIPOGRAFIA } from '@/constantes/tema';
import { obtenerLugarPorId } from '@/servicios/lugares';
import { useIdioma } from '@/hooks/useIdioma';
import { textoONada, tieneUbicacion } from '@/utilidades/datosLugar';

export default function PantallaDetalleLugar() {
  const { id } = useLocalSearchParams<{ id: string }>();
  // Espacio de la barra de navegación del teléfono: es más alto con botones y casi nada con gestos
  const margenes = useSafeAreaInsets();
  const {
    idioma,
    t,
    nombreCategoria,
    textoLugar,
    materiales: materialesDe,
    nombreLugar,
  } = useIdioma();
  const lugar = obtenerLugarPorId(id);

  if (!lugar) {
    return (
      <ScrollView
        style={estilos.pantalla}
        contentContainerStyle={[estilos.centrado, { paddingBottom: margenes.bottom + ESPACIOS.l }]}
      >
        <Stack.Screen options={{ title: t.ficha.noEncontradoTitulo }} />
        <EstadoVacio
          titulo={t.ficha.noEncontradoMensaje}
          descripcion={t.ficha.noEncontradoDescripcion}
          textoBoton={t.general.verTodosLosLugares}
          alPresionarBoton={() =>
            router.replace({ pathname: '/lugares', params: { categoria: '', busqueda: '' } })
          }
        />
      </ScrollView>
    );
  }

  const categoria = obtenerCategoria(lugar.categoriaId);
  const nombre = nombreLugar(lugar);
  const descripcion = textoONada(textoLugar(lugar, 'descripcion'));
  const horario = textoONada(textoLugar(lugar, 'horario'));
  const direccion = textoONada(lugar.direccion);
  const precio = textoONada(lugar.precio);
  const capacidad = textoONada(lugar.capacidad);
  const servicios = (lugar.servicios ?? []).filter((servicio) => textoONada(servicio));
  const materiales = materialesDe(lugar);
  // Los puntos verdes no son negocios: sin precio, calificación ni contacto comercial
  const comercial = esComercial(lugar.categoriaId);
  // En inglés, avisa cuando la información del lugar (que viene del Excel) está solo en español
  const soloEnEspanol =
    idioma === 'en' && Boolean(textoONada(lugar.descripcion)) && !textoONada(lugar.en?.descripcion);
  const conUbicacion = tieneUbicacion(lugar);
  const ubicacionSinConfirmar = conUbicacion && lugar.ubicacionConfirmada === false;

  const abrirComoLlegar = () => {
    if (!tieneUbicacion(lugar)) {
      return;
    }
    // Modo "indicaciones" de Google Maps: sin punto de partida usa la ubicación actual
    // de la persona y dibuja la ruta hasta el lugar (incluye transbordadores a las islas)
    const { latitude, longitude } = lugar.coordenadas;
    Linking.openURL(
      `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`,
    ).catch(() => {});
  };

  return (
    <ScrollView
      style={estilos.pantalla}
      contentContainerStyle={[estilos.contenido, { paddingBottom: margenes.bottom + ESPACIOS.xxl }]}
    >
      <Stack.Screen options={{ title: nombre }} />

      {/* 1. Información del lugar */}
      <View style={estilos.tarjeta}>
        {categoria && (
          <Text style={estilos.categoria}>
            {[nombreCategoria(categoria.id), textoLugar(lugar, 'subcategoria')]
              .filter(Boolean)
              .join(' · ')}
          </Text>
        )}
        <Text style={estilos.nombre}>{nombre}</Text>
        {comercial && <Estrellas valor={lugar.estrellas} />}

        {materiales.length > 0 && (
          <Dato icono="puntosVerdes" texto={t.ficha.recibe(materiales.join(', '))} pendiente="" />
        )}
        <Dato icono="horario" texto={horario} pendiente={t.pendientes.horario} />
        {comercial && <Dato icono="precio" texto={precio} pendiente={t.pendientes.precio} />}
        <Dato
          icono={conUbicacion ? 'ubicacion' : 'sinUbicacion'}
          texto={direccion}
          pendiente={conUbicacion ? t.pendientes.direccion : t.pendientes.sinUbicacion}
        />
      </View>

      {/* 2. Mapa con el punto del lugar */}
      <View style={estilos.seccion}>
        <Text style={estilos.tituloSeccion}>{t.ficha.ubicacion}</Text>
        <MapaLugar
          coordenadas={conUbicacion ? lugar.coordenadas : undefined}
          aproximada={ubicacionSinConfirmar}
          colorPunto={categoria?.colorMapa}
          nombre={nombre}
          alPresionar={abrirComoLlegar}
        />
        {ubicacionSinConfirmar && (
          <View style={estilos.aviso}>
            <Icono nombre="aviso" tamano={ICONO.pequeno} color={COLORES.sobreSecundario} />
            <Text style={estilos.textoAviso}>{t.ficha.ubicacionAproximada}</Text>
          </View>
        )}
        <Boton
          texto={conUbicacion ? t.ficha.comoLlegar : t.ficha.ubicacionNoDisponible}
          icono={conUbicacion ? 'ubicacion' : 'sinUbicacion'}
          deshabilitado={!conUbicacion}
          alPresionar={abrirComoLlegar}
        />
      </View>

      {/* 3. Imágenes */}
      <View style={estilos.seccion}>
        <Text style={estilos.tituloSeccion}>{t.ficha.fotos}</Text>
        <ImagenLugar foto={lugar.foto} nombreLugar={nombre} />
      </View>

      {/* 4. Información general */}
      <View style={estilos.seccion}>
        <Text style={estilos.tituloSeccion}>{t.ficha.informacionGeneral}</Text>
        <View style={estilos.tarjeta}>
          {soloEnEspanol && (
            <View style={estilos.dato}>
              <Icono nombre="idioma" tamano={ICONO.pequeno + 2} color={COLORES.textoSecundario} />
              <Text style={estilos.textoPendiente}>{t.ficha.soloEnEspanol}</Text>
            </View>
          )}
          <Text style={descripcion ? estilos.descripcion : estilos.textoPendiente}>
            {descripcion ?? t.pendientes.descripcion}
          </Text>
          {capacidad && <Dato icono="capacidad" texto={capacidad} pendiente="" />}
          {servicios.length > 0 && (
            <Dato icono="servicios" texto={servicios.join(' · ')} pendiente="" />
          )}
        </View>
        {comercial && <TarjetaContacto contacto={lugar.contacto} />}
      </View>
    </ScrollView>
  );
}

// Fila con ícono: muestra el dato o, si falta, el texto "por confirmar" en gris
function Dato({
  icono,
  texto,
  pendiente,
}: {
  icono: NombreIcono;
  texto: string | undefined;
  pendiente: string;
}) {
  return (
    <View style={estilos.dato}>
      <Icono nombre={icono} tamano={ICONO.pequeno + 2} color={COLORES.textoSecundario} />
      <Text style={texto ? estilos.descripcion : estilos.textoPendiente}>{texto ?? pendiente}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: COLORES.fondo,
  },
  contenido: {
    gap: ESPACIOS.l,
    padding: ESPACIOS.l,
  },
  seccion: {
    gap: ESPACIOS.s,
  },
  tituloSeccion: {
    ...TIPOGRAFIA.titulo2,
    color: COLORES.texto,
  },
  centrado: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: ESPACIOS.l,
  },
  tarjeta: {
    gap: ESPACIOS.s,
    padding: ESPACIOS.l,
    borderRadius: RADIOS.tarjeta,
    borderWidth: BORDES.tarjeta,
    borderColor: COLORES.borde,
    backgroundColor: COLORES.superficie,
  },
  categoria: {
    ...TIPOGRAFIA.etiqueta,
    color: COLORES.primario,
  },
  nombre: {
    ...TIPOGRAFIA.titulo1,
    color: COLORES.texto,
  },
  dato: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: ESPACIOS.s,
  },
  aviso: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: ESPACIOS.s,
    padding: ESPACIOS.s,
    borderRadius: RADIOS.chip,
    backgroundColor: COLORES.secundarioSuave,
  },
  textoAviso: {
    ...TIPOGRAFIA.pequeno,
    flex: 1,
    color: COLORES.sobreSecundario,
  },
  descripcion: {
    ...TIPOGRAFIA.cuerpo,
    flexShrink: 1,
    color: COLORES.texto,
  },
  textoPendiente: {
    ...TIPOGRAFIA.cuerpo,
    flexShrink: 1,
    color: COLORES.textoSecundario,
  },
});
