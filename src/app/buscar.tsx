import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Buscador } from '@/componentes/Buscador';
import { EstadoVacio } from '@/componentes/EstadoVacio';
import { FilaIsla } from '@/componentes/FilaIsla';
import { FilaLugar } from '@/componentes/FilaLugar';
import { FiltroCategorias } from '@/componentes/FiltroCategorias';
import { Icono } from '@/componentes/Icono';
import { COLORES, ESPACIOS, TIPOGRAFIA } from '@/constantes/tema';
import { useIdioma } from '@/hooks/useIdioma';
import { buscarIslas, obtenerLugares } from '@/servicios/lugares';
import type { IdCategoria } from '@/tipos/lugar';

// Se abre al tocar el buscador de Inicio: el teclado aparece al tiro,
// las categorías quedan debajo y los resultados se filtran mientras se escribe.
export default function PantallaBuscar() {
  const margenes = useSafeAreaInsets();
  const { t } = useIdioma();
  const [busqueda, setBusqueda] = useState('');
  const [categoria, setCategoria] = useState<IdCategoria | null>(null);

  const resultados = obtenerLugares({ busqueda, categoriaId: categoria ?? undefined });
  // Si se escribe el nombre de una isla, aparece arriba para verla en el mapa
  const islas = buscarIslas(busqueda);
  const hayFiltro = busqueda.trim().length > 0 || categoria !== null;

  const limpiarFiltros = () => {
    setBusqueda('');
    setCategoria(null);
  };

  return (
    <View style={[estilos.pantalla, { paddingTop: margenes.top + ESPACIOS.s }]}>
      <View style={estilos.barra}>
        <Pressable
          onPress={() => router.back()}
          hitSlop={ESPACIOS.s}
          accessibilityRole="button"
          accessibilityLabel={t.general.volver}
        >
          <Icono nombre="volver" color={COLORES.primario} />
        </Pressable>
        <View style={estilos.buscador}>
          <Buscador valor={busqueda} alCambiar={setBusqueda} autoFoco />
        </View>
      </View>

      <View style={estilos.filtro}>
        <FiltroCategorias seleccionada={categoria} alSeleccionar={setCategoria} />
      </View>

      <FlatList
        style={estilos.lista}
        contentContainerStyle={[estilos.contenido, { paddingBottom: margenes.bottom + ESPACIOS.l }]}
        data={resultados}
        keyExtractor={(lugar) => lugar.id}
        // Permite tocar un resultado sin tener que cerrar antes el teclado
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        ListHeaderComponent={
          islas.length > 0 || resultados.length > 0 ? (
            <View style={estilos.encabezado}>
              {islas.map((isla) => (
                <FilaIsla
                  key={isla.id}
                  isla={isla}
                  cantidadLugares={obtenerLugares({ islaId: isla.id }).length}
                  alPresionar={() =>
                    router.navigate({ pathname: '/mapa', params: { isla: isla.id } })
                  }
                />
              ))}
              {resultados.length > 0 ? (
                <Text style={estilos.conteo}>
                  {hayFiltro ? t.busqueda.resultados(resultados.length) : t.busqueda.todos}
                </Text>
              ) : null}
            </View>
          ) : undefined
        }
        ListEmptyComponent={
          // Si apareció una isla, basta con su fila: no se muestra el pudú triste
          islas.length > 0 ? undefined : (
            <EstadoVacio
              titulo={t.busqueda.sinResultadosTitulo}
              descripcion={t.busqueda.sinResultadosDescripcion}
              textoBoton={t.busqueda.quitarFiltros}
              alPresionarBoton={limpiarFiltros}
            />
          )
        }
        renderItem={({ item: lugar }) => (
          <FilaLugar
            lugar={lugar}
            alPresionar={() => router.push({ pathname: '/lugar/[id]', params: { id: lugar.id } })}
          />
        )}
      />
    </View>
  );
}

const estilos = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: COLORES.fondo,
  },
  barra: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: ESPACIOS.m,
    paddingHorizontal: ESPACIOS.l,
  },
  buscador: {
    flex: 1,
  },
  filtro: {
    paddingTop: ESPACIOS.m,
    paddingBottom: ESPACIOS.s,
    paddingLeft: ESPACIOS.xs,
  },
  lista: {
    flex: 1,
  },
  contenido: {
    gap: ESPACIOS.s,
    paddingHorizontal: ESPACIOS.l,
  },
  encabezado: {
    gap: ESPACIOS.s,
  },
  conteo: {
    ...TIPOGRAFIA.pequeno,
    color: COLORES.textoSecundario,
  },
});
