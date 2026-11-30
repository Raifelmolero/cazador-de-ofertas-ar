// Pack Vendedor (/pro de calculadoraml.com.ar) — BORRADOR.
// /pro sigue noindex hasta que haya link de pago. No inventar link ni precio.

export const MP_LINK_PACK = '' // TODO Raifel: pegar acá el link de pago de Mercado Pago (no inventar)
export const PRECIO_PACK: string | null = null // TODO Raifel: precio final

/** Flag: las calculadoras de vendedores mandan a /pro en vez de a ofertas. APAGADO por defecto;
 *  se prende con NEXT_PUBLIC_PRO_EN_CALC=1 solo cuando haya link de pago y OK de Raifel. */
export const proEnCalculadoras = (): boolean => process.env.NEXT_PUBLIC_PRO_EN_CALC === '1'
