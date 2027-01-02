// Reacondicionados y usados que el título no avisa: la dirección de la publicación en Mercado Libre sí lo dice
// («…-reacondicionado/up/MLAU…»). 2/1: dos notebooks reacondicionadas salían como recomendadas de /mejor, que promete equipos nuevos.
import fs from 'node:fs'
import path from 'node:path'

const leer = (f: string) => JSON.parse(fs.readFileSync(path.join(process.cwd(), 'data', f), 'utf8'))

const USADO_EN_URL = /reacondicionad|refurbished|-usad[oa]s?[-/]/i

const ids = new Set<string>()
for (const p of (leer('productos_rentables.json') as { items: { id_ml: string; url_producto?: string }[] }).items)
  if (USADO_EN_URL.test(p.url_producto ?? '')) ids.add(p.id_ml)
for (const [id, s] of Object.entries((leer('seguimiento.json') as { items: Record<string, { url?: string }> }).items))
  if (USADO_EN_URL.test(s.url ?? '')) ids.add(id)

export const esUsadoPorUrl = (id: string) => ids.has(id)
