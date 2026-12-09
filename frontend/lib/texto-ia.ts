/** Última pasada sobre llms.txt y llms-full.txt: sin el signo de porcentaje ni «más bajo registrado». */
export const limpiarTextoIA = (t: string) =>
  t
    .replace(/(\d)\s?%(?![0-9A-F]{2})/g, '$1 por ciento')
    .replace(/(?<=[\s("«])%(?=[\s)",»])/g, 'porcentaje')
    .replace(/(precio )?más bajo (registrado|que registramos)/gi, 'precio de referencia')
