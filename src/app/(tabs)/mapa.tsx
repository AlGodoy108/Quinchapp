import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { EstadoVacio } from '@/componentes/EstadoVacio';
import { FiltroCategorias } from '@/componentes/FiltroCategorias';
import { Icono } from '@/componentes/Icono';
import { MapaLugares } from '@/componentes/MapaLugares';
import { obtenerIsla } from '@/constantes/islas';
import { BORDES, COLORES, ESPACIOS, ICONO, RADIOS, TIPOGRAFIA } from '@/constantes/tema';
import { useIdioma } from '@/hooks/useIdioma';
import { obtenerLugares } from '@/servicios/lugares';
import type { IdCategoria } from '@/tipos/lugar';
import { tieneUbicacion } from '@/utilidades/datosLugar';

export default function PantallaMapa() {
  const margenes = useSafeAreaInsets();
  const { t } = useIdioma();
  const [categoria, setCategoria] = useState<IdCategoria | null>(null);
  // Llega desde el buscador al tocar una isla (ej. /mapa?isla=llingua)
  const { isla: idIsla } = useLocalSearchParams<{ isla?: string }>();
  const isla = obtenerIsla(idIsla);

  const lugares = obtenerLugares({ categoriaId: categoria ?? undefined, islaId: isla?.id });
  const textoIsla = !isla
    ? undefined
    : lugares.length === 0
      ? categoria
        ? t.islas.sinLugaresCategoria(isla.nombre)
        : t.islas.sinLugares(isla.nombre)
      : t.islas.lugaresEn(lugares.length, isla.nombre);
  const cantidadSinUbicacion = lugares.filter((lugar) => !tieneUbicacion(lugar)).length;
  // En web el mapa se reemplaza por una lista, que sí muestra los lugares sin ubicación
  const esMapaReal = Platform.OS !== 'web';
  // Con una isla elegida el mapa igual se mueve hasta ella, aunque no tenga lugares
  const mapaVacio = esMapaReal && !isla && lugares.length === cantidadSinUbicacion;

  return (
    <View style={estilos.pantalla}>
      <MapaLugares
        lugares={lugares}
        alAbrirLugar={(lugar) => router.push({ pathname: '/lugar/[id]', params: { id: lugar.id } })}
        enfoque={isla?.region}
        textoVacio={textoIsla}
      />
      <View style={[estilos.filtro, { top: margenes.top + ESPACIOS.s }]}>
        <FiltroCategorias seleccionada={categoria} alSeleccionar={setCategoria} />
      </View>

      {mapaVacio && (
        <View style={estilos.capaVacia} pointerEvents="box-none">
          <View style={estilos.tarjetaVacia}>
            <EstadoVacio
              compacto
              titulo={t.mapa.vacioTitulo}
              descripcion={lugares.length === 0 ? t.mapa.vacioSinLugares : t.mapa.vacioSinUbicacion}
              textoBoton={lugares.length > 0 ? t.mapa.verEnLista : undefined}
              alPresionarBoton={() =>
                router.navigate({
                  pathname: '/lugares',
                  params: { categoria: categoria ?? '', busqueda: '' },
                })
              }
            />
          </View>
        </View>
      )}

      {isla && (
        <View style={estilos.aviso}>
          <Icono nombre="mapa" tamano={ICONO.pequeno} color={COLORES.primario} />
          <Text style={estilos.textoIsla}>{textoIsla}</Text>
          <Pressable
            onPress={() => router.setParams({ isla: '' })}
            hitSlop={ESPACIOS.s}
            accessibilityRole="button"
            accessibilityLabel={t.islas.verTodaLaComuna}
          >
            <Icono nombre="cerrar" tamano={ICONO.pequeno + 2} color={COLORES.textoSecundario} />
          </Pressable>
        </View>
      )}

      {esMapaReal && !isla && !mapaVacio && cantidadSinUbicacion > 0 && (
        <View style={estilos.aviso}>
          <Icono nombre="sinUbicacion" tamano={ICONO.pequeno} color={COLORES.textoSecundario} />
          <Text style={estilos.textoAviso}>{t.mapa.sinUbicacion(cantidadSinUbicacion)}</Text>
        </View>
      )}
    </View>
  );
}

const estilos = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: COLORES.fondo,
  },
  filtro: {
    position: 'absolute',
    left: 0,
    right: 0,
  },
  capaVacia: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    padding: ESPACIOS.xxl,
  },
  tarjetaVacia: {
    width: '100%',
    borderRadius: RADIOS.tarjeta,
    borderWidth: BORDES.tarjeta,
    borderColor: COLORES.borde,
    backgroundColor: COLORES.superficie,
  },
  aviso: {
    position: 'absolute',
    bottom: ESPACIOS.l,
    left: ESPACIOS.l,
    right: ESPACIOS.l,
    flexDirection: 'row',
    alignItems: 'center',
    gap: ESPACIOS.s,
    padding: ESPACIOS.m,
    borderRadius: RADIOS.tarjeta,
    borderWidth: BORDES.tarjeta,
    borderColor: COLORES.borde,
    backgroundColor: COLORES.superficie,
  },
  textoIsla: {
    ...TIPOGRAFIA.cuerpo,
    flex: 1,
    color: COLORES.texto,
  },
  textoAviso: {
    ...TIPOGRAFIA.pequeno,
    flex: 1,
    color: COLORES.textoSecundario,
  },
});
