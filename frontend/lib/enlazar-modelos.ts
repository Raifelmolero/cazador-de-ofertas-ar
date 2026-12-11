// Parte el texto de una celda en tramos y marca los que nombran un producto de la guía, para
// enlazarlos a su publicación (Clarity 8-10/12: toques sin respuesta en la guía de notebooks).
// El nombre se compara sin el aclarado entre paréntesis ni las pulgadas: «Lenovo LOQ (gamer)»
// aparece en la tabla como «Lenovo LOQ». El más largo gana («… Slim 3 táctil» antes que «… Slim 3»).

export type Tramo = { texto: string; url?: string; nombre?: string }

const corto = (n: string) => n.replace(/\s*\([^)]*\)/g, '').replace(/\s\d{2}"/g, '').trim()

export function enlazarModelos(texto: string, productos: { nombre: string; url: string }[]): Tramo[] {
  const claves = productos
    .map(p => ({ clave: corto(p.nombre), nombre: p.nombre, url: p.url }))
    .filter(p => p.clave)
    .sort((a, b) => b.clave.length - a.clave.length)
  const tramos: Tramo[] = []
  let resto = texto
  while (resto) {
    let hallado: { i: number; c: (typeof claves)[number] } | undefined
    for (const c of claves) {
      const i = resto.indexOf(c.clave)
      if (i >= 0 && (!hallado || i < hallado.i)) hallado = { i, c }
    }
    if (!hallado) break
    if (hallado.i > 0) tramos.push({ texto: resto.slice(0, hallado.i) })
    tramos.push({ texto: hallado.c.clave, url: hallado.c.url, nombre: hallado.c.nombre })
    resto = resto.slice(hallado.i + hallado.c.clave.length)
  }
  if (resto) tramos.push({ texto: resto })
  return tramos
}
