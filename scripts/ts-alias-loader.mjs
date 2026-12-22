// Loader mínimo para importar lib/*.ts desde Node sin build: resuelve '@/…' a frontend/,
// agrega extensión a los imports sin extensión y deja pasar los .json como módulo.
import { pathToFileURL, fileURLToPath } from 'node:url'
import { existsSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'

const FRONT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'frontend')
const EXTS = ['', '.ts', '.tsx', '.json', '/index.ts', '/index.tsx']

function probar(base) {
  for (const e of EXTS) {
    const p = base + e
    if (existsSync(p) && statSync(p).isFile()) return p
  }
  return null
}

export async function resolve(specifier, context, next) {
  let base = null
  if (specifier.startsWith('@/')) base = path.join(FRONT, specifier.slice(2))
  else if ((specifier.startsWith('./') || specifier.startsWith('../')) && context.parentURL?.startsWith('file:')) {
    base = path.resolve(path.dirname(fileURLToPath(context.parentURL)), specifier)
  }
  if (base) {
    const p = probar(base)
    if (p) return { url: pathToFileURL(p).href, shortCircuit: true }
  }
  return next(specifier, context)
}

export async function load(url, context, next) {
  if (url.endsWith('.json') && url.startsWith('file:')) {
    const txt = readFileSync(fileURLToPath(url), 'utf8')
    return { format: 'module', source: `export default ${txt}`, shortCircuit: true }
  }
  if (url.endsWith('.tsx') && url.startsWith('file:')) {
    return { format: 'module', source: 'export default {}', shortCircuit: true }
  }
  return next(url, context)
}
