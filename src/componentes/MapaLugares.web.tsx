import { ScrollView, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { EstadoVacio } from '@/componentes/EstadoVacio';
import { FilaLugar } from '@/componentes/FilaLugar';
import { COLORES, ESPACIOS, TIPOGRAFIA } from '@/constantes/tema';
import { useIdioma } from '@/hooks/useIdioma';
import type { Lugar, RegionMapa } from '@/tipos/lugar';

type Props = {
  lugares: Lugar[];
  alAbrirLugar: (lugar: Lugar) => void;
  // En web no hay mapa que mover: el enfoque se ignora
  enfoque?: RegionMapa;
  textoVacio?: string;
};

// react-native-maps no funciona en web: aquí solo se muestra la lista como reemplazo
export function MapaLugares({ lugares, alAbrirLugar, textoVacio }: Props) {
  const margenes = useSafeAreaInsets();
  const { t } = useIdioma();

  return (
    <ScrollView
      style={estilos.fondo}
      contentContainerStyle={[estilos.contenido, { paddingTop: margenes.top + 72 }]}
    >
      <Text style={estilos.aviso}>{t.mapa.soloCelular}</Text>
      {lugares.length === 0 ? (
        <EstadoVacio
          titulo={t.mapa.webVacioTitulo}
          descripcion={textoVacio ?? t.mapa.vacioSinLugares}
        />
      ) : (
        lugares.map((lugar) => (
          <FilaLugar key={lugar.id} lugar={lugar} alPresionar={() => alAbrirLugar(lugar)} />
        ))
      )}
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  fondo: {
    flex: 1,
    backgroundColor: COLORES.fondo,
  },
  contenido: {
    gap: ESPACIOS.s,
    paddingHorizontal: ESPACIOS.l,
    paddingBottom: ESPACIOS.l,
  },
  aviso: {
    ...TIPOGRAFIA.pequeno,
    color: COLORES.textoSecundario,
    textAlign: 'center',
  },
});
