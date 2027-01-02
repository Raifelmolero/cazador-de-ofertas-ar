// 31/12: desde enero 2027 los títulos con «diciembre 2026» o «Navidad» quedan viejos. Un solo lugar para
// todos (guías, comparativas y landings); las URLs no cambian. Las páginas de regalos de Navidad no pasan por acá.
export function aEnero(t: string): string {
  // Fechas de eventos que no cambian de año solas (el Día de la Madre 2027 cae otro día): sin tocar.
  if (/Día de(l| la)? (Madre|Padre|Niño)|Hot Sale/.test(t)) return t
  return t
    // Plazos de Navidad que ya pasaron.
    .replace(/, panel y entrega antes del 24\/12/, ' y panel')
    .replace(/ y para que llegue antes del 24\b/, '')
    .replace(/^Diciembre 2026 en Argentina[^:]*:/, 'En Argentina:')
    .replace(/\b([Rr]egalos?(?: caros| tecnológicos?)?) (?:de |para )Navidad(?: 2026)?/g, '$1 2027')
    .replace(/ y regalos de Navidad( 2026)?/g, ' y regalos de Reyes')
    .replace(/,? para (Navidad|regalar en Navidad)/g, '')
    .replace(/ \((Navidad)\)/g, '')
    .replace(/:? (regalos de )?Navidad 2026/g, ' 2027')
    .replace(/(Ofertas) de diciembre( 2026)?\b/g, '$1 de enero 2027')
    .replace(/\b(de) diciembre 2026\b/gi, '$1 2027')
    .replace(/\b([Ee])n diciembre( de)? 2026\b/g, '$1n 2027')
    .replace(/\bDiciembre 2026\b/g, 'En 2027')
    .replace(/\bdiciembre 2026\b/g, '2027')
    .replace(/\ben diciembre\b/g, 'en enero')
    // El año suelto pasa a 2027; se respetan las fechas y los eventos que sí fueron en 2026.
    .replace(/(?<!(?:Friday|Monday|Day|noviembre de|octubre de|diciembre de) |\/)\b2026\b/g, '2027')
    // Sin el año repetido al final («Regalos 2027 …: cómo elegir 2027»).
    .replace(/(\b2027\b.*?) 2027$/, '$1')
}

/**
 * Cuerpo de las landings /mejores/black-friday-* (H1, bajada, respuesta corta, preguntas y enlaces): el 1/1 el
 * título ya decía 2027 y adentro seguían «para Navidad 2026» y «de cara a Navidad». No toca la fecha real del
 * Black Friday 2026.
 */
export function cuerpoEnero(t: string): string {
  return t
    .replace(/Ahora, de cara a Navidad, conviene/g, 'Ahora conviene')
    .replace(/,? (de cara a|para) (la )?Navidad( 2026)?(?=\?)/g, ' en 2027')
    .replace(/(?:,? (?:para|de cara a)|:) Navidad 2026\b/g, ' en 2027')
    .replace(/,? (?:para|de cara a) Navidad\b/g, '')
    .replace(/\b([Ee])n diciembre( de)? 2026\b/g, '$1n 2027')
    .replace(/\bdiciembre 2026\b/gi, '2027')
    .replace(/\b(Regalos? [a-záéíóúñ]+) de Navidad\b/g, '$1')
}

const CAMPOS = ['nombre', 'titulo', 'seoTitulo', 'descripcion', 'seoDescripcion', 'pregunta'] as const

/** El mismo objeto con los textos de título y descripción pasados a enero. */
export function conEnero<T extends object>(o: T): T {
  const r = { ...o } as Record<string, unknown>
  for (const k of CAMPOS) if (typeof r[k] === 'string') r[k] = aEnero(r[k] as string)
  return r as T
}
