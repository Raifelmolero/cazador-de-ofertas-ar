// Banner de temporada: UNA sola fuente de verdad de qué fecha comercial se
// promociona según el día (hora argentina). Las fechas de Cyber Monday y Black
// Friday salen de lib/cybermonday.ts; cambiar allá y esto acompaña.
// Se evalúa en el render del servidor y, como la home es estática y se deploya
// cada ~3 días (deploy agrupado), se vuelve a evaluar en el navegador al montar
// (components/BannerTemporadaVivo.tsx): el banner cambia el día que corresponde.
import { BLACK_FRIDAY, CYBER_MONDAY } from './cybermonday'

export interface Temporada {
  id: 'madre' | 'cyber' | 'blackfriday' | 'blackfriday-finde' | 'navidad' | 'reyes' | 'cole'
  href: string
  titulo: string
  bajada: string
  /** clases Tailwind (literales, para que el JIT las vea) */
  caja: string
  texto: string
  /** YYYY-MM-DD inclusive, hora argentina; desde null = sin inicio */
  desde: string | null
  hasta: string
  /** true si `hasta` es EL día de la fecha (muestra "faltan N días") */
  cuenta?: boolean
  /** ilustración de Don Ofertín (public/personaje), apaisada, 480 px de ancho */
  escena?: string
  /** archivo .ics de recordatorios; se ofrece en el banner hasta el día `inicio` */
  agenda?: { href: string; inicio: string }
}

const diaSiguiente = (f: string) => {
  const d = new Date(`${f}T12:00:00-03:00`)
  d.setUTCDate(d.getUTCDate() + 1)
  return d.toISOString().slice(0, 10)
}

export const TEMPORADAS: Temporada[] = [
  {
    id: 'madre',
    href: '/dia-de-la-madre',
    titulo: '🎁 Día de la Madre: domingo 18 de octubre',
    bajada: 'Regalos en oferta con el descuento verificado → ver los regalos',
    caja: 'border-pink-400/30 bg-pink-500/10 hover:border-pink-400/60',
    texto: 'text-pink-200',
    desde: null,
    hasta: '2026-10-18',
    cuenta: true,
  },
  {
    id: 'cyber',
    href: '/black-friday',
    titulo: `💻 Cyber Monday: ${CYBER_MONDAY.oficial ? CYBER_MONDAY.fechasTexto : 'fechas a confirmar'}`,
    bajada: 'Cada oferta contra su precio habitual → ver cuáles bajaron de verdad',
    caja: 'border-cyan-400/30 bg-cyan-500/10 hover:border-cyan-400/60',
    texto: 'text-cyan-200',
    desde: '2026-10-19',
    hasta: CYBER_MONDAY.fin,
    escena: '/personaje/escena-cyber-monday.webp',
    agenda: { href: '/black-friday/agenda.ics', inicio: CYBER_MONDAY.inicio },
  },
  {
    id: 'blackfriday',
    href: '/black-friday',
    titulo: `🖤 Black Friday: ${BLACK_FRIDAY.fechasTexto}`,
    // Sin «mirá la previa»: el banner sigue el mismo día del Black Friday.
    bajada: 'Ofertas comparadas contra el historial de precios → ver las elegidas',
    caja: 'border-yellow-400/30 bg-yellow-400/10 hover:border-yellow-400/60',
    texto: 'text-yellow-200',
    desde: diaSiguiente(CYBER_MONDAY.fin),
    hasta: BLACK_FRIDAY.fecha,
    cuenta: true,
    agenda: { href: '/black-friday/agenda.ics', inicio: BLACK_FRIDAY.fecha },
  },
  {
    // Sábado y domingo (BLACK_FRIDAY.ultimoDia): el sitio lo sigue tratando como Black Friday.
    id: 'blackfriday-finde',
    href: '/black-friday',
    titulo: '⏳ Black Friday: últimas horas',
    bajada: 'Lo que sigue con buen precio, comparado contra el historial → ver las ofertas',
    caja: 'border-yellow-400/30 bg-yellow-400/10 hover:border-yellow-400/60',
    texto: 'text-yellow-200',
    desde: diaSiguiente(BLACK_FRIDAY.fecha),
    hasta: BLACK_FRIDAY.ultimoDia,
  },
  {
    // Terminado el Black Friday (lunes 30/11 en adelante), la home pasa a Navidad.
    id: 'navidad',
    href: '/regalos-navidad',
    titulo: '🎄 Regalos de Navidad y Reyes en oferta',
    bajada: 'Por presupuesto y con el descuento verificado → ver los regalos',
    caja: 'border-green-400/30 bg-green-500/10 hover:border-green-400/60',
    texto: 'text-green-200',
    desde: diaSiguiente(BLACK_FRIDAY.ultimoDia),
    hasta: '2026-12-25',
    escena: '/personaje/escena-navidad.webp',
  },
  {
    // 2/1/2027: el banner de Navidad seguía hasta el 6/1.
    id: 'reyes',
    href: '/guias/regalos-de-reyes-2027-segun-presupuesto',
    titulo: '🎁 Reyes: miércoles 6 de enero',
    bajada: 'Ideas por presupuesto → revisá la fecha de entrega antes de pagar',
    caja: 'border-yellow-400/30 bg-yellow-400/10 hover:border-yellow-400/60',
    texto: 'text-yellow-200',
    desde: '2026-12-26',
    hasta: '2027-01-06',
    cuenta: true,
  },
  {
    id: 'cole',
    href: '/guias/vuelta-al-cole-2027-que-comprar-y-cuando',
    titulo: '🎒 Vuelta al cole 2027',
    bajada: 'Notebook, tablet, mochila y escritorio: qué comprar ahora y qué puede esperar →',
    caja: 'border-cyan-400/30 bg-cyan-500/10 hover:border-cyan-400/60',
    texto: 'text-cyan-200',
    desde: '2027-01-07',
    hasta: '2027-03-07',
  },
]

const ms = (fecha: string, hora: string) => new Date(`${fecha}T${hora}-03:00`).getTime()

/** Temporada vigente en `ahora`, o null si no hay ninguna. */
export function temporadaActual(ahora = new Date()): Temporada | null {
  const t = ahora.getTime()
  return (
    TEMPORADAS.find(
      (s) => (s.desde === null || t >= ms(s.desde, '00:00:00')) && t <= ms(s.hasta, '23:59:59.999'),
    ) ?? null
  )
}

/** "faltan N días" / "es hoy" hasta el día de la fecha (hora argentina), o
 *  null si la temporada no tiene un día puntual o faltan más de 14 días. */
export function cuentaRegresiva(t: Temporada, ahora = new Date()): string | null {
  if (!t.cuenta) return null
  const hoy = new Date(ahora.getTime() - 3 * 3_600_000).toISOString().slice(0, 10)
  const dias = Math.round((ms(t.hasta, '12:00:00') - ms(hoy, '12:00:00')) / 86_400_000)
  if (dias < 0 || dias > 14) return null
  if (dias === 0) return '¡es hoy!'
  return dias === 1 ? 'falta 1 día' : `faltan ${dias} días`
}
