import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';

import { Icono } from '@/componentes/Icono';
import { LogoContacto } from '@/componentes/LogoContacto';
import { BORDES, COLORES, ESPACIOS, ICONO, RADIOS, TIPOGRAFIA } from '@/constantes/tema';
import type { Contacto } from '@/tipos/lugar';
import { useIdioma } from '@/hooks/useIdioma';
import { type EnlaceContacto, enlacesContacto } from '@/utilidades/datosLugar';

// "Contacto comercial": un botón por cada forma de contacto (teléfono, WhatsApp,
// cada red social, correo y sitio web), con su logo. Solo aparecen los que tienen dato.
export function TarjetaContacto({ contacto }: { contacto?: Contacto }) {
  const { t } = useIdioma();
  const enlaces = enlacesContacto(contacto, t.contacto);

  return (
    <View style={estilos.tarjeta}>
      <View style={estilos.encabezado}>
        <View style={estilos.textos}>
          <Text style={estilos.titulo}>{t.contacto.titulo}</Text>
          {enlaces.length === 0 && <Text style={estilos.pendiente}>{t.pendientes.contacto}</Text>}
        </View>
        {enlaces.length === 0 && (
          <Icono nombre="informacion" tamano={ICONO.normal} color={COLORES.textoSecundario} />
        )}
      </View>

      {enlaces.length > 0 && (
        <View style={estilos.botones}>
          {enlaces.map((enlace) => (
            <BotonContacto key={`${enlace.tipo}-${enlace.enlace}`} enlace={enlace} />
          ))}
        </View>
      )}
    </View>
  );
}

function BotonContacto({ enlace }: { enlace: EnlaceContacto }) {
  return (
    <Pressable
      style={({ pressed }) => [estilos.boton, pressed && estilos.presionado]}
      onPress={() => Linking.openURL(enlace.enlace).catch(() => {})}
      accessibilityRole="button"
      accessibilityLabel={`${enlace.texto}: ${enlace.detalle}`}
    >
      <LogoContacto tipo={enlace.tipo} />
      <Text style={estilos.texto} numberOfLines={1}>
        {enlace.texto}
      </Text>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  tarjeta: {
    gap: ESPACIOS.m,
    padding: ESPACIOS.l,
    borderRadius: RADIOS.tarjeta,
    borderWidth: BORDES.tarjeta,
    borderColor: COLORES.borde,
    backgroundColor: COLORES.superficie,
  },
  encabezado: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: ESPACIOS.m,
  },
  textos: {
    flex: 1,
    gap: 2,
  },
  titulo: {
    ...TIPOGRAFIA.titulo3,
    color: COLORES.texto,
  },
  pendiente: {
    ...TIPOGRAFIA.pequeno,
    color: COLORES.textoSecundario,
  },
  // Dos botones por fila; si queda uno solo en la última fila, ocupa todo el ancho
  botones: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: ESPACIOS.s,
  },
  boton: {
    flexBasis: '45%',
    flexGrow: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: ESPACIOS.s,
    minHeight: 48,
    paddingHorizontal: ESPACIOS.m,
    borderRadius: RADIOS.boton,
    borderWidth: BORDES.tarjeta,
    borderColor: COLORES.borde,
    backgroundColor: COLORES.superficie,
  },
  presionado: {
    backgroundColor: COLORES.fondo,
  },
  texto: {
    ...TIPOGRAFIA.boton,
    flexShrink: 1,
    color: COLORES.texto,
  },
});
