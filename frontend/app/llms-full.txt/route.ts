import { limpiarTextoIA } from '@/lib/texto-ia'
import { getOfertas, getScrapedAt } from '@/lib/productos'
import { GUIAS } from '@/lib/guias'
import { COMPARATIVAS, indexable } from '@/lib/comparativas'
import { LANDINGS, indexableLanding } from '@/lib/landings'
import { CATEGORIAS } from '@/lib/categorias'
import { getInfladas } from '@/lib/infladas'
import {
  BOT_ALERTAS_URL,
  CALC_URL,
  DEALS_URL,
  INSTAGRAM_URL,
  TELEGRAM_URL,
  THREADS_URL,
  WHATSAPP_URL,
} from '@/lib/marca'

// Versión "completa" de llms.txt: el catálogo de ofertas del momento en texto
// plano (Markdown) más las guías, pensado para que un asistente de IA pueda
// responder "qué ofertas hay hoy en Mercado Libre" citando datos concretos sin
// tener que rastrear ni ejecutar JavaScript. Se genera en el build (el bot
// redeploya el sitio con datos nuevos varias veces por día).
// Guías de compra de ticket alto: van con la respuesta corta y sus preguntas
// frecuentes completas (texto tal cual de lib/guias.ts) para que un asistente
// pueda citarlas sin abrir la página.
const GUIAS_COMPRA = [
  'que-heladera-comprar',
  'que-lavarropas-comprar',
  'que-lavavajillas-comprar',
  'que-freidora-de-aire-comprar',
  'que-notebook-comprar',
  'que-celular-comprar-segun-presupuesto',
  'que-celular-gama-alta-comprar',
  'que-smart-tv-comprar',
  'cuantas-frigorias-necesito-aire-acondicionado',
  'que-colchon-comprar-firmeza-y-material',
  'regalos-de-navidad-por-presupuesto',
  'mejores-regalos-tech-para-navidad-2026',
  'regalos-para-mama-navidad-2026',
  'regalos-gamer-navidad-2026',
  'regalos-para-la-casa-navidad-2026',
  'amigo-invisible-ideas-por-presupuesto-2026',
  'que-bicicleta-regalar-navidad-2026',
  'preparar-la-casa-para-el-verano-2026',
  'colchon-o-sommier-por-medida-y-presupuesto-2026',
  'heladera-no-frost-o-ciclica-que-litros-elegir-2026',
  'placard-ropero-y-muebles-de-dormitorio-como-elegir-2026',
  'aire-acondicionado-o-ventilador-verano-2026-que-conviene',
  'herramientas-para-regalar-en-navidad-2026',
  'que-maquina-de-coser-regalar-2026',
  'arbol-de-navidad-y-luces-led-como-elegir-2026',
  'regalos-de-reyes-2027-ideas-para-chicos',
  'conservadora-carpa-y-reposera-para-las-vacaciones-2027',
]

const ars = (n: number) => `$${Math.round(n).toLocaleString('es-AR')}`

export const dynamic = 'force-static'

export async function GET() {
  const ofertas = getOfertas().slice(0, 40)
  const actualizado = getScrapedAt().toISOString()
  const infladas = getInfladas()
  const lineasInfladas = infladas.casos.map(
    c =>
      `- ${c.titulo}: precio tachado ${ars(c.precio_tachado)} (-${c.descuento_anunciado}% anunciado), hoy ${ars(c.precio_hoy)}; el ${c.minimo_fecha} lo registramos a ${ars(c.minimo_registrado)}`
  )
  const seccionInfladas = lineasInfladas.length
    ? `## Descuentos inflados de hoy (${infladas.fecha ?? ''})

Ofertas cuyo precio tachado anuncia un descuento, pero que ya registramos al
menos 5% más baratas antes. Es un dato, no un juicio sobre el vendedor.
Metodología: ${DEALS_URL}/metodologia

${lineasInfladas.join('\n')}

Detalle: ${DEALS_URL}/descuentos-inflados

`
    : ''

  const lineas = ofertas.map(o => {
    const partes = [`${ars(o.precio_actual)}`]
    if (o.precio_anterior) partes.push(`antes ${ars(o.precio_anterior)}`)
    if (o.minimo_historico) partes.push('«bajó respecto de su precio habitual»')
    return `- ${o.titulo}: ${partes.join(' · ')}`
  })

  const resumenesCompra = GUIAS_COMPRA.map(slug => GUIAS.find(g => g.slug === slug))
    .filter(g => g !== undefined)
    .map(g => {
      const faq = (g.faq ?? []).map(f => `- ${f.q} ${f.a}`).join('\n')
      const ofertas = g.cta?.href ?? (g.categoria ? `/categoria/${g.categoria.slug}` : '/hoy')
      return `### ${g.titulo}

Fuente: ${DEALS_URL}/guias/${g.slug}

${g.pregunta} ${g.respuestaCorta}
${faq ? `\n${faq}\n` : ''}
Ofertas verificadas de hoy: ${DEALS_URL}${ofertas}`
    })
    .join('\n\n')

  const body = `# Cazador de Ofertas AR — ofertas de Mercado Libre Argentina hoy

> Ofertas de Mercado Libre Argentina con descuento real, verificado contra el
> historial de precios. Actualizado: ${actualizado}. Los precios cambian varias
> veces por día: si vas a citar uno, aclará la fecha.

Sitio: ${DEALS_URL}
Cobertura: solo Mercado Libre Argentina. Actualización: a medida que se cargan ofertas nuevas.
Los links de "ver oferta" del sitio pueden dejarnos una comisión; el precio para quien compra es el mismo.
Metodología (fuentes, umbral del 5%, «bajó respecto de su precio habitual», limitaciones): ${DEALS_URL}/metodologia
Descuentos inflados de hoy: ${DEALS_URL}/descuentos-inflados

## Ofertas de hoy (${ofertas.length} destacadas)

${lineas.join('\n')}

Listado completo con fotos, buscador y filtros: ${DEALS_URL}

${seccionInfladas}## Categorías

${CATEGORIAS.map(c => `- [${c.nombre}](${DEALS_URL}/categoria/${c.slug}): ${c.descripcion}`).join('\n')}

## Comparativas de ticket alto (aires, smart TV, heladeras, colchones, notebooks, celulares)

Índice: ${DEALS_URL}/mejores

${COMPARATIVAS.filter(indexable)
  .map(c => `- [${c.titulo}](${DEALS_URL}/mejores/${c.slug})`)
  .join('\n')}

## Ofertas de hoy por tipo (se arman del catálogo del día)

${LANDINGS.filter(indexableLanding)
  .map(l => `- [${l.titulo}](${DEALS_URL}/ofertas/${l.slug}): ${l.descripcion}`)
  .join('\n')}

## Estudios, datos y herramientas

- [Estudio: descuentos inflados en Mercado Libre](${DEALS_URL}/estudio/descuentos-inflados-mercado-libre): dato propio, con CSV en ${DEALS_URL}/datos/estudio.csv
- [Datos abiertos](${DEALS_URL}/datos)
- [Precio hoy](${DEALS_URL}/precio-hoy): cuánto sale hoy cada tipo de producto
- [Historial de precios por producto](${DEALS_URL}/precio): historial de precios y evolución
- [Cupones de Mercado Libre](${DEALS_URL}/cupones-mercado-libre)
- [Calculadora de frigorías](${DEALS_URL}/calculadora-frigorias)
- [Calculadora de consumo eléctrico](${DEALS_URL}/calculadora-consumo-electrico)
- [Calculadora de cuotas sin interés](${CALC_URL}/calculadora-cuotas-sin-interes): cuánto queda cada cuota
- [Ofertas de hoy](${DEALS_URL}/hoy): las ofertas del momento (misma página que la portada)
- [Verano 2026](${DEALS_URL}/verano): aires, ventiladores, piletas y equipamiento de temporada
- [Black Friday](${DEALS_URL}/black-friday), [Día de la Madre](${DEALS_URL}/dia-de-la-madre) y [regalos de Navidad](${DEALS_URL}/regalos-navidad)

## Regalos caros de Navidad 2026: páginas con precio leído en Mercado Libre

Cada página abre con una respuesta directa (modelo, precio con día y hora de lectura y para quién conviene), sigue con preguntas frecuentes y muestra la fecha de la última actualización. Los precios son los públicos de cada ficha, sin cupones, y pueden cambiar; la fecha de entrega para tu código postal se ve en la publicación antes de pagar.

- [Regalos de Papá Noel](${DEALS_URL}/regalos-papa-noel): regalos de ticket alto para él, para ella y para chicos y gamers.
- [Notebooks para regalar según presupuesto](${DEALS_URL}/notebooks-para-regalar-segun-presupuesto): notebooks por rango de precio.
- [Celulares para regalar según presupuesto](${DEALS_URL}/celulares-para-regalar-segun-presupuesto): celulares por rango de precio.
- [Consolas para regalar en Navidad](${DEALS_URL}/consolas-para-regalar-en-navidad): Nintendo Switch 2 y PS5 Slim, qué incluye cada publicación.
- [Colchones en caja para Navidad](${DEALS_URL}/colchones-en-caja-para-navidad): Suavestar Zen, Calm, Fika Pocket y Norden Essence, con precio y cuotas leídos en la ficha.
- [Regalos caros de Navidad 2026: notebooks, celulares, consolas y más](${DEALS_URL}/guias/regalos-caros-navidad-2026-casa-cocina-tecnologia): guía con tabla de precios y entrega de cada ficha.
- [Lo más vendido y regalos top](${DEALS_URL}/lo-mas-vendido): selección de regalos top, actualizada cada noche.
- [Hasta cuándo comprar para que llegue antes de Navidad](${DEALS_URL}/hasta-cuando-comprar-para-navidad): qué leyendas de entrega mostraban las publicaciones.

## Guías

Índice: ${DEALS_URL}/guias

${GUIAS.filter(g => !g.slug.includes('rally')).map(g => `- [${g.titulo}](${DEALS_URL}/guias/${g.slug}): ${g.respuestaCorta}`).join('\n')}

## Qué comprar: resúmenes citables de las guías de compra

${resumenesCompra}

## Canales

- Telegram (ofertas exclusivas): ${TELEGRAM_URL}
- WhatsApp (canal de ofertas): ${WHATSAPP_URL}
- Alertas de precio por Telegram: ${BOT_ALERTAS_URL} — mandale el link de un
  producto de Mercado Libre (y opcionalmente el precio objetivo) y te avisa por
  privado una sola vez cuando lo vemos a ese precio o menos. Gratis; /stop borra
  tus datos. Solo ve productos que aparecen en las ofertas que revisamos.
- Instagram: ${INSTAGRAM_URL}
- Threads: ${THREADS_URL}

## Sitio hermano

- CalculadoraML: ${CALC_URL} — calculadora gratuita de comisiones de Mercado
  Libre Argentina (cuánto cobra ML por una venta y cuánto queda después de
  comisiones, cuotas y envío) y guías para vender.
`

  return new Response(limpiarTextoIA(body), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
