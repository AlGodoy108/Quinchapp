import { StyleSheet, Text, View } from 'react-native';

import { Icono } from '@/componentes/Icono';
import { COLORES, ESPACIOS, FUENTES, ICONO, TIPOGRAFIA } from '@/constantes/tema';
import { useIdioma } from '@/hooks/useIdioma';

export function Estrellas({ valor }: { valor?: number }) {
  const { t } = useIdioma();
  const tieneValor = typeof valor === 'number' && Number.isFinite(valor) && valor > 0;

  if (!tieneValor) {
    return (
      <View style={estilos.contenedor} accessibilityLabel={t.pendientes.estrellas}>
        <Icono nombre="estrella" tamano={ICONO.pequeno} color={COLORES.borde} />
        <Text style={estilos.sinValor}>{t.pendientes.estrellas}</Text>
      </View>
    );
  }

  return (
    <View style={estilos.contenedor} accessibilityLabel={t.ficha.estrellas(valor.toFixed(1))}>
      <Icono
        nombre="estrella"
        tamano={ICONO.pequeno}
        color={COLORES.estrella}
        relleno={COLORES.estrella}
      />
      <Text style={estilos.valor}>{valor.toFixed(1)}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: ESPACIOS.xs,
  },
  valor: {
    ...TIPOGRAFIA.pequeno,
    fontFamily: FUENTES.media,
    color: COLORES.texto,
  },
  sinValor: {
    ...TIPOGRAFIA.pequeno,
    color: COLORES.textoSecundario,
  },
});
