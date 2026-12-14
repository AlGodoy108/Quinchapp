import AsyncStorage from '@react-native-async-storage/async-storage';
import { getLocales } from 'expo-localization';
import { createContext, type ReactNode, useCallback, useEffect, useMemo, useState } from 'react';

import { type Idioma, TEXTOS, type Textos } from '@/constantes/textos';

// Donde se guarda el idioma que eligió la persona (queda guardado en el teléfono)
const CLAVE_IDIOMA = 'quinchapp.idioma';

export type ValorIdioma = {
  idioma: Idioma;
  t: Textos;
  cambiarIdioma: (idioma: Idioma) => void;
};

export const ContextoIdioma = createContext<ValorIdioma | null>(null);

function esIdioma(valor: unknown): valor is Idioma {
  return valor === 'es' || valor === 'en';
}

// La primera vez se usa el idioma del teléfono: español si está en español
// y, en cualquier otro idioma, inglés (lo más útil para turistas extranjeros).
function idiomaDelTelefono(): Idioma {
  try {
    return getLocales()[0]?.languageCode === 'es' ? 'es' : 'en';
  } catch {
    return 'es';
  }
}

// Envuelve toda la app. No muestra nada hasta saber el idioma, para que no
// aparezca la app en un idioma y cambie al instante al otro.
export function ProveedorIdioma({ children }: { children: ReactNode }) {
  const [idioma, setIdioma] = useState<Idioma | null>(null);

  useEffect(() => {
    AsyncStorage.getItem(CLAVE_IDIOMA)
      .then((guardado) => setIdioma(esIdioma(guardado) ? guardado : idiomaDelTelefono()))
      .catch(() => setIdioma(idiomaDelTelefono()));
  }, []);

  const cambiarIdioma = useCallback((nuevo: Idioma) => {
    setIdioma(nuevo);
    AsyncStorage.setItem(CLAVE_IDIOMA, nuevo).catch(() => {});
  }, []);

  const valor = useMemo(
    () => (idioma ? { idioma, t: TEXTOS[idioma], cambiarIdioma } : null),
    [idioma, cambiarIdioma],
  );

  if (!valor) {
    return null;
  }
  return <ContextoIdioma.Provider value={valor}>{children}</ContextoIdioma.Provider>;
}
