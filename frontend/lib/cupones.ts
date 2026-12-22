// Cupón del día de Mercado Libre (data/cupones-del-dia.json). Los códigos los
// manda Mercado Libre al canal oficial de Afiliados para difundir; acá solo se
// muestran mientras están vigentes. El campo `confirmado` (día argentino en que
// se vio el cupón en Mercado Libre) decide cuáles van en «Cupones hoy». La
// lógica pura vive en cuponesCore.ts (la usa también el componente cliente).
import data from '@/data/cupones-del-dia.json'
import { cuponesConfirmadosHoy as confirmadosHoy, cuponesVigentes as vigentes, type CuponDelDia } from './cuponesCore'

export { hoyAR, textoCupon, textoConfirmado, validarCupon, validarListaCupones, linkMLValido, type CuponDelDia } from './cuponesCore'

export function cuponesVigentes(ahora = new Date(), cupones: CuponDelDia[] = data.cupones): CuponDelDia[] {
  return vigentes(ahora, cupones)
}

/** Vigentes y confirmados en Mercado Libre hoy (hora argentina). */
export function cuponesConfirmadosHoy(ahora = new Date(), cupones: CuponDelDia[] = data.cupones): CuponDelDia[] {
  return confirmadosHoy(ahora, cupones)
}

// ML extendió el Cyber Monday (canal de Afiliados, 6/11): mientras haya un cupón
// vigente de esa campaña, los avisos dicen «sigue extendido» en vez de «terminó».
export function cyberExtendido(ahora = new Date(), cupones: CuponDelDia[] = data.cupones): boolean {
  return cuponesVigentes(ahora, cupones).some(c => /cyber monday sigue|extendid/i.test(c.campania ?? ''))
}
