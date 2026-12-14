import {
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  useFonts,
} from '@expo-google-fonts/poppins';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { MarcoTelefono } from '@/componentes/MarcoTelefono';
import { ProveedorIdioma } from '@/componentes/ProveedorIdioma';
import { COLORES, TIPOGRAFIA } from '@/constantes/tema';
import { useIdioma } from '@/hooks/useIdioma';

SplashScreen.preventAutoHideAsync();

export default function LayoutRaiz() {
  const [fuentesCargadas, errorFuentes] = useFonts({
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
  });

  if (!fuentesCargadas && !errorFuentes) {
    return null;
  }

  // ProveedorIdioma no muestra la app hasta saber el idioma guardado
  return (
    <ProveedorIdioma>
      <Navegacion />
    </ProveedorIdioma>
  );
}

function Navegacion() {
  const { t } = useIdioma();

  // Se llega aquí con las fuentes y el idioma listos: ya se puede quitar la pantalla de carga
  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  return (
    <MarcoTelefono>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: COLORES.fondo },
          headerTintColor: COLORES.primario,
          headerTitleStyle: { ...TIPOGRAFIA.titulo3, color: COLORES.texto },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: COLORES.fondo },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="buscar" options={{ headerShown: false, animation: 'fade' }} />
        <Stack.Screen
          name="lugar/[id]"
          options={{ title: t.general.detalle, headerBackTitle: t.general.volver }}
        />
      </Stack>
      <StatusBar style="dark" />
    </MarcoTelefono>
  );
}
