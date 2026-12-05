'use client'
// Muestra a sus hijos solo dentro de la ventana [inicio, fin] (ms). El HTML del servidor ya trae el
// contenido (con `hidden` si a la hora del build todavía no corresponde), y en el navegador se decide
// con la hora real. Así un rally que arranca entre dos deploys se ve el día que empieza y se oculta
// el día que termina, sin rebuild ni ISR. Si el JS no corre, queda lo que decidió el servidor.
import { useSyncExternalStore, type ReactNode } from 'react'

// La «tienda» es el reloj: no hay evento al que suscribirse, la hora se lee al hidratar.
const sinSuscripcion = () => () => {}

export default function VentanaRally({
  inicio,
  fin,
  visibleAlBuild,
  children,
  className,
  ...resto
}: {
  inicio: number
  fin: number
  visibleAlBuild: boolean
  children: ReactNode
  className?: string
  id?: string
  'data-seccion'?: string
}) {
  // En el servidor (y mientras hidrata) vale lo que decidió el build; ya en el navegador, la hora real.
  const visible = useSyncExternalStore(
    sinSuscripcion,
    () => {
      const t = Date.now()
      return t >= inicio && t <= fin
    },
    () => visibleAlBuild,
  )
  return (
    <div hidden={!visible} className={className} {...resto}>
      {children}
    </div>
  )
}
