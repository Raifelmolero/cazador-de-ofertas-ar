// Chequeo estático de links internos (sin tocar producción, sin red).
//   cd frontend && node --import ../scripts/ts-register.mjs ../scripts/chequeo-links-internos.mjs [--json]
// Revisa: (1) links internos escritos en app/, components/, lib/, data/*.json y public/llms*.txt que
// no resuelven a ninguna página; (2) URLs del sitemap que no existen o que redirigen (301);
// (3) cadenas de redirects (A -> B -> C) y destinos de redirect inexistentes.
// Salida: lista de problemas. Código de salida 1 si hay alguno.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL, fileURLToPath } from 'node:url'

const FRONT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'frontend')
const imp = async rel => import(pathToFileURL(path.join(FRONT, rel)).href)
const SOLO_JSON = process.argv.includes('--json')

// ---------- 1. Tabla de rutas desde el sistema de archivos ----------
const rutas = [] // { segs: [...], dinamica: bool }
function caminar(dir, segs) {
  for (const nombre of readdirSync(dir)) {
    const p = path.join(dir, nombre)
    if (statSync(p).isDirectory()) {
      if (nombre.startsWith('_') || nombre.startsWith('@')) continue
      const seg = /^\(.*\)$/.test(nombre) ? null : nombre // grupos de rutas no suman segmento
      caminar(p, seg === null ? segs : [...segs, seg])
    } else if (/^(page|route)\.(tsx|ts)$/.test(nombre)) {
      rutas.push({ segs, dinamica: segs.some(s => s.startsWith('[')) })
    } else if (dir !== path.join(FRONT, 'app') || true) {
      // archivos estáticos dentro de app/ (agenda.ics, estudio.csv, feed.xml, llms.txt…)
      if (/\.(ics|csv|xml|txt|json|png|ico|svg)$/.test(nombre) && !/^(opengraph-image|icon|apple-icon)/.test(nombre)) rutas.push({ segs: [...segs, nombre], dinamica: false, archivo: true })
    }
  }
}
caminar(path.join(FRONT, 'app'), [])
// Convenciones de metadata que generan URL: opengraph-image / icon / apple-icon (tsx o png)
function metadatos(dir, segs) {
  for (const nombre of readdirSync(dir)) {
    const p = path.join(dir, nombre)
    if (statSync(p).isDirectory()) { if (!nombre.startsWith('_')) metadatos(p, /^\(.*\)$/.test(nombre) ? segs : [...segs, nombre]) }
    else if (/^(opengraph-image|twitter-image|icon|apple-icon)\./.test(nombre)) rutas.push({ segs: [...segs, nombre.split('.')[0]], dinamica: segs.some(s => s.startsWith('[')), meta: true })
  }
}
metadatos(path.join(FRONT, 'app'), [])
// public/
function publico(dir, base) {
  for (const nombre of readdirSync(dir)) {
    const p = path.join(dir, nombre)
    if (statSync(p).isDirectory()) publico(p, [...base, nombre])
    else rutas.push({ segs: [...base, nombre], dinamica: false, archivo: true })
  }
}
publico(path.join(FRONT, 'public'), [])
// sitemap.ts, robots.ts, sitemap.xml
rutas.push({ segs: ['sitemap.xml'], dinamica: false }, { segs: ['robots.txt'], dinamica: false })

// ---------- 2. Catálogos de slugs para las rutas dinámicas ----------
const validadores = {}
const sinVerificar = new Set()
async function cat(nombre, fn) { try { validadores[nombre] = await fn() } catch (e) { sinVerificar.add(`${nombre}: ${e.message.split('\n')[0]}`) } }
await cat('guias', async () => { const m = await imp('lib/guias.ts'); return new Set(m.GUIAS.map(g => g.slug)) })
await cat('mejores', async () => { const m = await imp('lib/comparativas.ts'); return new Set(m.COMPARATIVAS.map(c => c.slug)) })
await cat('ofertas', async () => { const m = await imp('lib/landings.ts'); return new Set(m.LANDINGS.map(c => c.slug)) })
await cat('categoria', async () => { const m = await imp('lib/categorias.ts'); return new Set(m.CATEGORIAS.map(c => c.slug)) })
await cat('vs', async () => { const m = await imp('lib/vs.ts'); return new Set(m.DUELOS.map(c => c.slug)) })
await cat('precio-hoy', async () => { const m = await imp('lib/preciohoy.ts'); return new Set(m.PRECIOS_HOY.map(c => c.slug)) })
await cat('comparador', async () => { const m = await imp('lib/comparador.ts'); return new Set(m.COMPARADORES.map(c => c.slug)) })
await cat('regalos-navidad', async () => {
  const m = await imp('lib/regalos-paginas.ts')
  const src = readFileSync(path.join(FRONT, 'app/regalos-navidad/[presupuesto]/page.tsx'), 'utf8')
  const rangos = [...src.slice(src.indexOf('const RANGOS'), src.indexOf('export const generateStaticParams')).matchAll(/slug:\s*'([^']+)'/g)].map(x => x[1])
  return new Set([...rangos, ...m.PAGINAS_REGALO.map(r => r.slug)])
})
await cat('black-friday', async () => { const m = await imp('lib/black-friday-landings.ts'); return new Set(m.LANDINGS_BF.map(c => c.slug)) })
// /mejor/[slug] es dinámica sin params extra: las 3 estáticas viven aparte, el resto = presupuestos con equipos.
await cat('mejor', async () => { const m = await imp('lib/presupuesto.ts'); return new Set(m.presupuestosConEquipos().map(x => x.p.slug)) })
// /precio/[slug] redirige a la búsqueda si no existe (no es 404): no se valida el slug.
const DINAMICAS_LIBRES = new Set(['precio', 'calculadora', 'vender', 'tiktok'])

// ---------- 3. Redirects de next.config ----------
const cfg = (await import(pathToFileURL(path.join(FRONT, 'next.config.mjs')).href)).default
const redirects = (await cfg.redirects()).filter(r => !r.has) // los condicionados por host no aplican a cazadordeofertas.com.ar
function reDeSource(src) {
  // path-to-regexp mínimo: :param, :param(regex), :path*, comodines
  let out = ''
  for (let i = 0; i < src.length;) {
    if (src[i] === ':') {
      let j = i + 1
      while (j < src.length && /[A-Za-z0-9_]/.test(src[j])) j++
      let patron = '[^/]+'
      if (src[j] === '(') { let d = 1, k = j + 1; while (k < src.length && d) { if (src[k] === '(') d++; if (src[k] === ')') d--; k++ } patron = src.slice(j + 1, k - 1); j = k }
      if (src[j] === '*') { patron = '.*'; j++ } else if (src[j] === '+') { patron = '.+'; j++ }
      out += `(?:${patron})`; i = j
    } else { out += src[i].replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); i++ }
  }
  return new RegExp(`^${out}$`)
}
const reglas = redirects.map(r => ({ re: reDeSource(r.source), src: r.source, dest: r.destination }))
const redirigeA = p => reglas.find(r => r.re.test(p))

// ---------- 4. Resolución de un path ----------
function resolver(p) {
  // devuelve 'ok' | 'redirect' | 'noexiste' | 'sinverificar'
  p = p.replace(/\/+$/, '') || '/'
  if (p === '/') return 'ok'
  const rd = redirigeA(p)
  if (rd) return 'redirect'
  const segs = p.split('/').filter(Boolean).map(s => decodeURIComponent(s))
  let mejor = 'noexiste'
  for (const r of rutas) {
    if (r.segs.length !== segs.length) continue
    let ok = true, dinSeg = -1
    for (let i = 0; i < segs.length; i++) {
      if (r.segs[i].startsWith('[')) { dinSeg = i; continue }
      if (r.segs[i] !== segs[i]) { ok = false; break }
    }
    if (!ok) continue
    if (dinSeg < 0) return 'ok'
    // dinámica: validar contra el catálogo del primer segmento
    const padre = r.segs[0]
    if (r.meta) { const v = validadores[padre]; return v ? (v.has(segs[dinSeg]) ? 'ok' : 'noexiste') : 'sinverificar' }
    if (DINAMICAS_LIBRES.has(padre)) return 'ok'
    const v = validadores[padre]
    if (!v) { mejor = 'sinverificar'; continue }
    if (v.has(segs[dinSeg])) return 'ok'
    // /mejor/<estática> no entra por acá (la estática ya devolvió ok arriba)
    mejor = 'noexiste'
  }
  return mejor
}

// ---------- 5. Cosecha de links ----------
// Falsos positivos conocidos: /ayuda es un pathname de ML en un filtro de clics; /buscar redirige solo en el dominio
// de ofertas (regla con host, que este chequeo descarta); el resto son regex.
const IGNORAR = new Set(['/ayuda', '/buscar'])
const problemas = []
const vistos = new Set()
const dominios = /^https?:\/\/(?:www\.)?(?:cazadordeofertas|calculadoraml)\.com\.ar(\/[^\s"'`<>)]*)?/
function revisar(archivo, linea, ruta, contexto) {
  let p = ruta.split('#')[0].split('?')[0]
  if (!p.startsWith('/') || p.startsWith('//')) return
  const dyn = p.indexOf('${')
  let prefijo = false
  if (dyn >= 0) { p = p.slice(0, dyn); prefijo = true }
  p = p.replace(/\/+$/, '')
  if (!p) return
  if (/^\/(api|_next)\b/.test(p)) return
  if (IGNORAR.has(p) || p.includes('$')) return
  if (/\.(png|jpe?g|webp|svg|ico|css|js|woff2?|mp4)$/i.test(p) && !existsSync(path.join(FRONT, 'public', p))) {
    const clave = `${archivo}|${p}`; if (!vistos.has(clave)) { vistos.add(clave); problemas.push({ tipo: 'archivo-publico-falta', archivo, linea, ruta: p }) }
    return
  }
  if (prefijo) {
    // `/guias/${slug}`: solo se puede validar que exista la ruta padre
    const padre = p.split('/').filter(Boolean)
    if (padre.length && !rutas.some(r => r.segs[0] === padre[0]) && !redirigeA(p)) {
      const clave = `${archivo}|${ruta}`; if (!vistos.has(clave)) { vistos.add(clave); problemas.push({ tipo: 'noexiste', archivo, linea, ruta }) }
    }
    return
  }
  const estado = resolver(p)
  if (estado === 'ok' || estado === 'sinverificar') return
  const clave = `${archivo}|${p}|${estado}`
  if (vistos.has(clave)) return
  vistos.add(clave)
  problemas.push({ tipo: estado, archivo, linea, ruta: p, a: estado === 'redirect' ? redirigeA(p)?.dest : undefined })
}

function archivos(dir, exts, acc = []) {
  for (const n of readdirSync(dir)) {
    if (n === 'node_modules' || n === '.next') continue
    const p = path.join(dir, n)
    if (statSync(p).isDirectory()) archivos(p, exts, acc)
    else if (exts.some(e => n.endsWith(e))) acc.push(p)
  }
  return acc
}
// literales con comillas que EMPIEZAN con / (link interno) o con la URL del sitio
const LIT = /(["'`])((?:https?:\/\/(?:www\.)?(?:cazadordeofertas|calculadoraml)\.com\.ar)?\/[A-Za-z0-9][^"'`\s<>\\]*?)\1/g
const archivosFuente = [
  ...archivos(path.join(FRONT, 'app'), ['.ts', '.tsx']),
  ...archivos(path.join(FRONT, 'components'), ['.ts', '.tsx']),
  ...archivos(path.join(FRONT, 'lib'), ['.ts', '.tsx']),
  ...archivos(path.join(FRONT, 'data'), ['.json']),
  ...archivos(path.join(FRONT, 'public'), ['llms.txt', 'llms-full.txt']),
  path.join(FRONT, 'app/llms.txt'), path.join(FRONT, 'app/llms-full.txt'),
].filter(f => existsSync(f) && statSync(f).isFile())
for (const f of archivosFuente) {
  const rel = path.relative(FRONT, f).replace(/\\/g, '/')
  const txt = readFileSync(f, 'utf8')
  const esJson = f.endsWith('.json')
  const lineas = txt.split('\n')
  lineas.forEach((l, i) => {
    if (/^\s*(import|export \* from)\b/.test(l) || /from\s+['"]/.test(l)) return
    for (const m of l.matchAll(LIT)) {
      let ruta = m[2]
      const d = ruta.match(dominios)
      if (d) ruta = d[1] || '/'
      else if (esJson && !/^\/(guias|mejores|mejor|ofertas|precio|precio-hoy|vs|categoria|comparador|regalos-navidad|black-friday|hoy|lo-mas-vendido)\b/.test(ruta)) continue
      // descartar paths de código que no son links (fetch a /api, rutas de archivo en disco…)
      if (/^\/(Users|tmp|usr|home|etc)\b/.test(ruta)) continue
      revisar(rel, i + 1, ruta)
    }
    // links markdown en llms*.txt
    if (/llms/.test(rel)) for (const m of l.matchAll(/\]\((https?:\/\/[^)\s]+|\/[^)\s]*)\)/g)) { const d = m[1].match(dominios); revisar(rel, i + 1, d ? d[1] || '/' : m[1]) }
  })
}

// ---------- 6. Sitemap ----------
let urlsSitemap = []
try {
  const sm = await imp('app/sitemap.ts')
  urlsSitemap = sm.default().map(x => x.url)
} catch (e) { sinVerificar.add(`sitemap: ${e.message.split('\n')[0]}`) }
for (const u of urlsSitemap) {
  const p = new URL(u).pathname
  const estado = resolver(p)
  if (estado === 'noexiste' || estado === 'redirect') problemas.push({ tipo: `sitemap-${estado}`, archivo: 'app/sitemap.ts', ruta: p, a: estado === 'redirect' ? redirigeA(p)?.dest : undefined })
}
const dups = urlsSitemap.filter((u, i) => urlsSitemap.indexOf(u) !== i)
for (const u of new Set(dups)) problemas.push({ tipo: 'sitemap-duplicada', archivo: 'app/sitemap.ts', ruta: new URL(u).pathname })

// ---------- 7. Redirects: destinos y cadenas ----------
for (const r of redirects) {
  const d = r.destination
  if (/^https?:/.test(d) || d.includes(':')) continue
  const dest = d.split('?')[0].split('#')[0]
  const e = resolver(dest)
  if (e === 'redirect') problemas.push({ tipo: 'redirect-encadenado', archivo: 'next.config.mjs', ruta: r.source, a: `${dest} -> ${redirigeA(dest)?.dest}` })
  else if (e === 'noexiste') problemas.push({ tipo: 'redirect-destino-no-existe', archivo: 'next.config.mjs', ruta: r.source, a: dest })
}

if (SOLO_JSON) console.log(JSON.stringify({ problemas, sinVerificar: [...sinVerificar], sitemap: urlsSitemap.length }, null, 1))
else {
  console.log(`Rutas: ${rutas.length} · redirects (sin host): ${redirects.length} · URLs en sitemap: ${urlsSitemap.length} · archivos revisados: ${archivosFuente.length}`)
  for (const s of sinVerificar) console.log(`  (sin verificar) ${s}`)
  const por = {}
  for (const p of problemas) (por[p.tipo] ??= []).push(p)
  for (const [t, xs] of Object.entries(por)) {
    console.log(`\n== ${t} (${xs.length})`)
    for (const x of xs.slice(0, 80)) console.log(`  ${x.archivo}${x.linea ? ':' + x.linea : ''}  ${x.ruta}${x.a ? '  ->  ' + x.a : ''}`)
    if (xs.length > 80) console.log(`  … y ${xs.length - 80} más`)
  }
  if (!problemas.length) console.log('\nSin problemas.')
}
process.exit(problemas.length ? 1 : 0)
