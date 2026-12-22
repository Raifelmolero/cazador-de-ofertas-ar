// Guía «Regalos caros de Navidad 2026»: su respuesta corta y dos preguntas frecuentes se arman con los JSON de datos de
// `main` (los mismos de /lo-mas-vendido y las páginas por presupuesto), así que un commit `datos:` los refresca sin deploy
// (la guía revalida). Sin precios recientes en los datos devuelve null y la guía muestra el texto fijo de lib/guias-navidad-1313.ts.
import { cargarCelularesRegalo, cargarLoMasVendido, cargarNotebooksRegalo } from '@/lib/lo-mas-vendido-datos'
import { armarBloqueCaros, type BloqueCaros } from '@/lib/guia-caros-perfiles'
import { diaISO, type ProductoTop } from '@/lib/lo-mas-vendido-lista'
import { elegirPara, faqHastaCuando, IDS_GUIA_ENTREGA, respuestaConviene, respuestaGuiaCaros, type PreguntaFaq } from '@/lib/respuesta-directa'

export const SLUG_GUIA_CAROS = 'regalos-caros-navidad-2026-casa-cocina-tecnologia'

export interface GuiaCarosViva {
  respuestaCorta: string
  /** YYYY-MM-DD de la lectura más reciente (fecha de «Actualizado el»). */
  modificada: string
  /** Preguntas nuevas que van al principio de la FAQ (visible y JSON-LD). */
  faq: PreguntaFaq[]
  /** Presupuesto, perfiles, tabla y entrega (lib/guia-caros-perfiles.ts); null si hay pocos regalos con precio reciente. */
  bloque: BloqueCaros | null
}

export async function guiaCarosViva(): Promise<GuiaCarosViva | null> {
  const [lmv, nb, cel] = await Promise.all([cargarLoMasVendido(), cargarNotebooksRegalo(), cargarCelularesRegalo()])
  const todos: ProductoTop[] = []
  for (const p of [...lmv.productos, ...nb.productos, ...cel.productos]) if (!todos.some(x => x.id === p.id)) todos.push(p)
  const resp = respuestaGuiaCaros(todos)
  if (!resp) return null
  const notebooks = elegirPara(nb.productos, ['MLA69124900', 'MLA1066172675', 'MLA80705739'])
  const faq: PreguntaFaq[] = []
  if (notebooks.length) faq.push({ q: '¿Qué notebook conviene regalar en Navidad 2026?', a: respuestaConviene(notebooks) })
  const bloque = armarBloqueCaros(todos)
  // La entrega sale de la `nota` de cada ficha (lectura del día); sin ella, las leyendas de lib/hasta-cuando-navidad.
  if (bloque) faq.push(...bloque.faq)
  else faq.push(faqHastaCuando(IDS_GUIA_ENTREGA, 'un regalo caro'))
  return { respuestaCorta: resp.texto, modificada: diaISO(resp.fecha), faq, bloque }
}
