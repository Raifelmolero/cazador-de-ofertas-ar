// Gran Rally Navideño de Mercado Libre (14 al 23/12/2026): categorías y ventanas por fecha.
// Módulo puro (sin imports): lo prueba bot/tests/test_rally_ml_1412.py.
// Las ventanas las aplica components/VentanaRally en el navegador: cambian solas sin otro build.

export const RALLY_ML = { desde: '2026-12-14', hasta: '2026-12-23' } as const
export const ULTIMO_MOMENTO = { desde: '2026-12-20', hasta: '2026-12-24' } as const

export const CATEGORIAS_RALLY: { id: string; nombre: string; slugs: string[] }[] = [
  { id: 'rally-tecnologia', nombre: 'Tecnología: teles y notebooks', slugs: ['smart-tv', 'notebooks'] },
  { id: 'rally-verano', nombre: 'Verano: piletas y jardín', slugs: ['piletas', 'muebles-de-jardin'] },
  { id: 'rally-climatizacion', nombre: 'Climatización: aires y ventiladores', slugs: ['aire-acondicionado', 'ventiladores'] },
  { id: 'rally-herramientas', nombre: 'Herramientas', slugs: ['herramientas-electricas'] },
  { id: 'rally-colchones', nombre: 'Colchones', slugs: ['colchones'] },
  { id: 'rally-hogar', nombre: 'Hogar y cocina', slugs: ['electro-de-cocina', 'freidoras-de-aire', 'aspiradoras'] },
  { id: 'rally-belleza', nombre: 'Belleza y perfumes', slugs: ['perfumes'] },
  { id: 'rally-juguetes', nombre: 'Juguetes', slugs: ['bebes-y-jugueteria'] },
]

/** Tope de precio de «tecnología»: lo que está por debajo va primero. */
export const TOPE_TECNOLOGIA = 3_000_000

const ms = (fecha: string, hora = '00:00:00') => new Date(`${fecha}T${hora}-03:00`).getTime()

export function ventana(desde: string, hasta: string = desde): { inicio: number; fin: number } {
  return { inicio: ms(desde), fin: ms(hasta, '23:59:59.999') }
}

/** Días del rally en formato YYYY-MM-DD. */
export function diasRally(): string[] {
  const out: string[] = []
  for (let t = ms(RALLY_ML.desde, '12:00:00'); t <= ms(RALLY_ML.hasta, '12:00:00'); t += 86_400_000) {
    out.push(new Date(t).toISOString().slice(0, 10))
  }
  return out
}

/** ¿La ventana incluye `ahora`? (lo que decide el servidor antes de que corra el navegador). */
export function enVentana(v: { inicio: number; fin: number }, ahora = new Date()): boolean {
  const t = ahora.getTime()
  return t >= v.inicio && t <= v.fin
}
