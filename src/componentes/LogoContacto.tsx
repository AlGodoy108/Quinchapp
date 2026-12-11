import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';

import { Icono } from '@/componentes/Icono';
import type { NombreIcono } from '@/constantes/iconos';
import { COLORES, COLORES_MARCAS, ICONO } from '@/constantes/tema';
import type { TipoContacto } from '@/utilidades/datosLugar';

type NombreLogo = ComponentProps<typeof Ionicons>['name'];

// Lucide no trae logos de marcas, por eso las redes sociales usan Ionicons
// (viene con Expo y funciona en Expo Go). Lo demás sigue con los íconos Lucide del Figma.
const LOGOS_MARCAS: Partial<Record<TipoContacto, { nombre: NombreLogo; color: string }>> = {
  whatsapp: { nombre: 'logo-whatsapp', color: COLORES_MARCAS.whatsapp },
  instagram: { nombre: 'logo-instagram', color: COLORES_MARCAS.instagram },
  facebook: { nombre: 'logo-facebook', color: COLORES_MARCAS.facebook },
  tiktok: { nombre: 'logo-tiktok', color: COLORES_MARCAS.tiktok },
  youtube: { nombre: 'logo-youtube', color: COLORES_MARCAS.youtube },
  x: { nombre: 'logo-x', color: COLORES_MARCAS.x },
  linkedin: { nombre: 'logo-linkedin', color: COLORES_MARCAS.linkedin },
};

const ICONOS_LUCIDE: Partial<Record<TipoContacto, NombreIcono>> = {
  telefono: 'telefono',
  correo: 'correo',
  sitioWeb: 'sitioWeb',
  redSocial: 'redesSociales',
};

export function LogoContacto({
  tipo,
  tamano = ICONO.normal,
}: {
  tipo: TipoContacto;
  tamano?: number;
}) {
  const marca = LOGOS_MARCAS[tipo];
  if (marca) {
    return <Ionicons name={marca.nombre} size={tamano} color={marca.color} />;
  }
  return (
    <Icono
      nombre={ICONOS_LUCIDE[tipo] ?? 'redesSociales'}
      tamano={tamano}
      color={COLORES.primario}
    />
  );
}
