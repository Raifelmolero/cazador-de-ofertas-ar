'use client'
// «actualizado hoy» / «actualizado el DD/MM» según la fecha REAL de la última lectura del precio.
// Las páginas son estáticas (deploy cada ~3 días): «hoy» se decide en el navegador con la fecha ART;
// el HTML del servidor siempre dice «el DD/MM», así nunca queda un «hoy» congelado de un build viejo.
import { useSyncExternalStore } from 'react'
import { hoyART, leyendaActualizado } from '@/lib/actualizado'

const vacio = () => () => {}
const hoyCliente = () => hoyART()
const enServidor = () => ''

export function ActualizadoHoy({ fecha }: { fecha: string }) {
  const hoy = useSyncExternalStore(vacio, hoyCliente, enServidor)
  const t = leyendaActualizado(fecha, hoy || undefined)
  return t ? <span className="whitespace-nowrap">{t}</span> : null
}
