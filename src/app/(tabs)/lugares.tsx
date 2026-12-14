import { router, useLocalSearchParams } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text } from 'react-native';

import { EstadoVacio } from '@/componentes/EstadoVacio';
import { FilaLugar } from '@/componentes/FilaLugar';
import { Icono } from '@/componentes/Icono';
import { obtenerCategoria } from '@/constantes/categorias';
import { COLORES, ESPACIOS, ICONO, RADIOS, TIPOGRAFIA } from '@/constantes/tema';
import { useIdioma } from '@/hooks/useIdioma';
import { obtenerLugares } from '@/servicios/lugares';

export default function PantallaLugares() {
  const { categoria, busqueda } = useLocalSearchParams<{
    categoria?: string;
    busqueda?: string;
  }>();
  const { t, nombreCategoria } = useIdioma();
  const categoriaActiva = obtenerCategoria(categoria) ? nombreCategoria(categoria) : null;
  const filtroActivo = categoriaActiva ?? (busqueda ? `“${busqueda}”` : null);

  return (
    <FlatList
      style={estilos.pantalla}
      contentContainerStyle={estilos.contenido}
      data={obtenerLugares({ categoriaId: categoria || undefined, busqueda })}
      keyExtractor={(lugar) => lugar.id}
      ListHeaderComponent={
        filtroActivo ? (
          <Pressable
            style={estilos.filtro}
            onPress={() => router.setParams({ categoria: '', busqueda: '' })}
            accessibilityRole="button"
            accessibilityLabel={t.lugares.quitarFiltro(filtroActivo)}
          >
            <Text style={estilos.textoFiltro}>{filtroActivo}</Text>
            <Icono nombre="cerrar" tamano={ICONO.pequeno - 2} color={COLORES.sobrePrimario} />
          </Pressable>
        ) : undefined
      }
      ListEmptyComponent={
        filtroActivo ? (
          <EstadoVacio
            titulo={t.lugares.sinResultadosTitulo}
            descripcion={t.lugares.sinResultadosDescripcion(filtroActivo)}
            textoBoton={t.general.verTodosLosLugares}
            alPresionarBoton={() => router.setParams({ categoria: '', busqueda: '' })}
          />
        ) : (
          <EstadoVacio titulo={t.lugares.vacioTitulo} descripcion={t.lugares.vacioDescripcion} />
        )
      }
      renderItem={({ item: lugar }) => (
        <FilaLugar
          lugar={lugar}
          alPresionar={() => router.push({ pathname: '/lugar/[id]', params: { id: lugar.id } })}
        />
      )}
    />
  );
}

const estilos = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: COLORES.fondo,
  },
  contenido: {
    gap: ESPACIOS.s,
    padding: ESPACIOS.l,
  },
  filtro: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: ESPACIOS.s,
    marginBottom: ESPACIOS.xs,
    paddingHorizontal: ESPACIOS.m,
    paddingVertical: ESPACIOS.s,
    borderRadius: RADIOS.chip,
    backgroundColor: COLORES.primario,
  },
  textoFiltro: {
    ...TIPOGRAFIA.boton,
    fontSize: 13,
    color: COLORES.sobrePrimario,
  },
});
