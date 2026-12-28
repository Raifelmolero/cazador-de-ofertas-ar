// Carga de data/lo-mas-vendido.json para /lo-mas-vendido. Igual que cupones-del-dia.json, la fuente es el
// JSON de `main` en GitHub: un commit `datos:` rota los productos SIN deploy (la página revalida cada hora).
// Si la red falla o el JSON no valida, queda el JSON incluido en el build; si tampoco tiene precios
// recientes, la lista sale vacía (estado vacío honesto en la página).
import incluido from '@/data/lo-mas-vendido.json'
import incluidoNotebooks from '@/data/notebooks-regalo.json'
import incluidoCelulares from '@/data/celulares-regalo.json'
import incluidoColchones from '@/data/colchones-en-caja.json'
import incluidoCalcNotebooks from '@/data/calculadora-notebooks-ofertas.json'
import { validarFichas, validarLista, type FichaCelular, type ListaTop } from '@/lib/lo-mas-vendido-lista'
import { oficializar } from '@/lib/links-oficiales'

const RAW = 'https://raw.githubusercontent.com/Raifelmolero/cazador-de-ofertas-ar/main/frontend/data/'
export const FUENTE_LO_MAS_VENDIDO = `${RAW}lo-mas-vendido.json`
export const FUENTE_NOTEBOOKS_REGALO = `${RAW}notebooks-regalo.json`
export const FUENTE_COLCHONES = `${RAW}colchones-en-caja.json`
export const FUENTE_CELULARES_REGALO = `${RAW}celulares-regalo.json`
export const FUENTE_CALC_NOTEBOOKS = `${RAW}calculadora-notebooks-ofertas.json`
export const REVALIDAR_SEGUNDOS = 3600

/** JSON de `main` (revalidate) con respaldo en el incluido en el build; lista vacía si ninguno tiene precios recientes. */
async function cargarConRaw(fuente: string, respaldo: unknown, ahora: Date): Promise<{ lista: ListaTop; raw: unknown }> {
  try {
    const r = await fetch(fuente, { next: { revalidate: REVALIDAR_SEGUNDOS }, signal: AbortSignal.timeout(8000) })
    if (r.ok) {
      const raw: unknown = await r.json()
      const lista = validarLista(raw, ahora)
      if (lista) return { lista: oficializar(lista), raw }
    }
  } catch {
    /* sin red o JSON roto: queda el del build */
  }
  return { lista: oficializar(validarLista(respaldo, ahora) ?? { actualizado: '', productos: [] }), raw: respaldo }
}

async function cargarLista(fuente: string, respaldo: unknown, ahora: Date): Promise<ListaTop> {
  return (await cargarConRaw(fuente, respaldo, ahora)).lista
}

export const cargarLoMasVendido = (ahora: Date = new Date()) => cargarLista(FUENTE_LO_MAS_VENDIDO, incluido, ahora)

/** Las listas de notebooks y celulares se escriben a mano y a veces llegan sin foto. La foto es del producto (no
 *  cambia con el precio), así que se toma la de /lo-mas-vendido para el mismo id, que la relectura nocturna trae de
 *  la ficha. Solo la foto: precio tachado y cuotas valen únicamente para la lectura en la que se vieron. */
async function conFotos(lista: ListaTop, ahora: Date): Promise<ListaTop> {
  if (lista.productos.every(p => p.imagen)) return lista
  const { productos: top } = await cargarLoMasVendido(ahora)
  const fotos = new Map(top.filter(p => p.imagen).map(p => [p.id, p.imagen as string]))
  return { ...lista, productos: lista.productos.map(p => (p.imagen || !fotos.has(p.id) ? p : { ...p, imagen: fotos.get(p.id) })) }
}

/** Colchones en caja de /colchones-en-caja-para-navidad (lista escrita a mano; la foto, si falta, no se inventa). */
export const cargarColchonesEnCaja = (ahora: Date = new Date()) => cargarLista(FUENTE_COLCHONES, incluidoColchones, ahora)

export const cargarNotebooksRegalo = async (ahora: Date = new Date()) =>
  conFotos(await cargarLista(FUENTE_NOTEBOOKS_REGALO, incluidoNotebooks, ahora), ahora)

/** Celulares de /celulares-para-regalar-segun-presupuesto y de la comparativa: lista validada + fichas por id. */
export async function cargarCelularesRegalo(ahora: Date = new Date()): Promise<ListaTop & { fichas: Record<string, FichaCelular> }> {
  const { lista, raw } = await cargarConRaw(FUENTE_CELULARES_REGALO, incluidoCelulares, ahora)
  const bruto = typeof raw === 'object' && raw !== null ? (raw as { fichas?: unknown }).fichas : undefined
  return { ...(await conFotos(lista, ahora)), fichas: validarFichas(bruto) }
}

export interface PerfilCalcNotebooks {
  id: string
  titulo: string
  detalle: string
  productos: ListaTop['productos']
}

/** Núcleo puro: arma los perfiles (2 a 3 notebooks con precio vigente cada uno) desde el JSON ya validado. */
export function armarPerfilesCalc(lista: ListaTop, rawPerfiles: unknown): PerfilCalcNotebooks[] {
  if (!Array.isArray(rawPerfiles)) return []
  const porId = new Map(lista.productos.map(p => [p.id, p]))
  const out: PerfilCalcNotebooks[] = []
  for (const r of rawPerfiles as Record<string, unknown>[]) {
    if (typeof r?.id !== 'string' || typeof r.titulo !== 'string' || !Array.isArray(r.ids)) continue
    const productos = r.ids.map(i => porId.get(String(i))).filter((p): p is ListaTop['productos'][number] => Boolean(p)).slice(0, 3)
    if (productos.length < 2) continue // un perfil con menos de 2 precios vigentes no se muestra
    out.push({ id: r.id, titulo: r.titulo, detalle: typeof r.detalle === 'string' ? r.detalle : '', productos })
  }
  return out
}

/** Notebooks caras de las calculadoras (data/calculadora-notebooks-ofertas.json de `main`, sin deploy). */
export async function cargarCalculadoraNotebooks(ahora: Date = new Date()): Promise<{ actualizado: string; perfiles: PerfilCalcNotebooks[] }> {
  const { lista, raw } = await cargarConRaw(FUENTE_CALC_NOTEBOOKS, incluidoCalcNotebooks, ahora)
  const conFoto = await conFotos(lista, ahora)
  const bruto = typeof raw === 'object' && raw !== null ? (raw as { perfiles?: unknown }).perfiles : undefined
  return { actualizado: conFoto.actualizado, perfiles: armarPerfilesCalc(conFoto, bruto) }
}
