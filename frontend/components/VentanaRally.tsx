'use client'
// Muestra a sus hijos solo dentro de la ventana [inicio, fin] (ms). El HTML del servidor ya trae el
// contenido (con `hidden` si a la hora del build todavía no corresponde), y en el navegador se decide
// con la hora real. Así un rally que arranca entre dos deploys se ve el día que empieza y se oculta
// el día que termina, sin rebuild ni ISR. Si el JS no corre, queda lo que decidió el servidor.
import { useEffect, useState, type ReactNode } from 'react'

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
  const [visible, setVisible] = useState(visibleAlBuild)
  useEffect(() => {
    const t = Date.now()
    setVisible(t >= inicio && t <= fin)
  }, [inicio, fin])
  return (
    <div hidden={!visible} className={className} {...resto}>
      {children}
    </div>
  )
}
