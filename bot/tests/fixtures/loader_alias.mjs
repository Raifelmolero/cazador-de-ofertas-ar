// Resolver para tests con node: alias «@/» -> frontend/ y especificadores sin extensión -> .ts (como hace Next).
import { existsSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'

const FRONT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..', 'frontend')

export async function resolve(specifier, context, next) {
  let destino = null
  if (specifier.startsWith('@/')) destino = path.join(FRONT, specifier.slice(2))
  else if ((specifier.startsWith('./') || specifier.startsWith('../')) && context.parentURL?.startsWith('file:')) {
    destino = path.resolve(path.dirname(fileURLToPath(context.parentURL)), specifier)
  }
  if (destino && !path.extname(destino) && existsSync(`${destino}.ts`)) return next(pathToFileURL(`${destino}.ts`).href, context)
  if (destino && path.extname(destino) === '.ts') return next(pathToFileURL(destino).href, context)
  return next(specifier, context)
}
