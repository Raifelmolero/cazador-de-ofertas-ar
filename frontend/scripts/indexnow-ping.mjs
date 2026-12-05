#!/usr/bin/env node
// IndexNow (plan 10M #7, 5/12): avisa a Bing/Copilot (y por Bing, a ChatGPT) qué URLs cambiaron.
// Correr DESPUÉS de cada deploy, con las URLs que cambiaron. No se ejecuta solo en ningún workflow.
//
//   node frontend/scripts/indexnow-ping.mjs https://cazadordeofertas.com.ar/precio-hoy/ventilador ...
//   node frontend/scripts/indexnow-ping.mjs --archivo urls.txt      (una URL por línea)
//   node frontend/scripts/indexnow-ping.mjs --dry-run <urls...>     (muestra el pedido sin mandarlo)
//
// La clave vive en frontend/public/<KEY>.txt (se sirve en la raíz de los dos dominios del deploy).
// IndexNow pide un pedido por host: si vienen URLs de cazadordeofertas.com.ar y calculadoraml.com.ar, van separadas.
import fs from 'node:fs'

const KEY = '7f3a9c2e5b8d41f6a0c3e9b72d5f18a4'
const ENDPOINT = 'https://api.indexnow.org/indexnow'
const MAX_POR_PEDIDO = 10000 // tope de la API

const args = process.argv.slice(2)
const dryRun = args.includes('--dry-run')
const iArchivo = args.indexOf('--archivo')
const crudas = [
  ...args.filter((a, i) => !a.startsWith('--') && !(iArchivo >= 0 && i === iArchivo + 1)),
  ...(iArchivo >= 0 ? fs.readFileSync(args[iArchivo + 1], 'utf8').split(/\r?\n/) : []),
]
  .map(s => s.trim())
  .filter(Boolean)

if (!crudas.length) {
  console.error('Uso: node frontend/scripts/indexnow-ping.mjs [--dry-run] [--archivo urls.txt] <url> [<url> ...]')
  process.exit(1)
}

// Solo URLs https absolutas; se agrupan por host.
const porHost = new Map()
for (const u of new Set(crudas)) {
  let url
  try {
    url = new URL(u)
  } catch {
    console.error(`URL inválida, se saltea: ${u}`)
    continue
  }
  if (url.protocol !== 'https:') {
    console.error(`No es https, se saltea: ${u}`)
    continue
  }
  if (!porHost.has(url.host)) porHost.set(url.host, [])
  porHost.get(url.host).push(url.href)
}

let fallo = false
for (const [host, urls] of porHost) {
  for (let i = 0; i < urls.length; i += MAX_POR_PEDIDO) {
    const urlList = urls.slice(i, i + MAX_POR_PEDIDO)
    const cuerpo = { host, key: KEY, keyLocation: `https://${host}/${KEY}.txt`, urlList }
    if (dryRun) {
      console.log(JSON.stringify(cuerpo, null, 2))
      continue
    }
    const r = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(cuerpo),
    })
    // 200 = recibido, 202 = recibido (la clave se valida después). 403 = clave no encontrada, 422 = URLs de otro host.
    const ok = r.status === 200 || r.status === 202
    console.log(`${host}: ${urlList.length} URL(s) → HTTP ${r.status}${ok ? '' : ' ' + (await r.text()).slice(0, 300)}`)
    if (!ok) fallo = true
  }
}
process.exit(fallo ? 1 : 0)
