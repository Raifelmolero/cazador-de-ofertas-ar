// Nombre de ficha como se busca en Argentina («Notebook Lenovo i5 16GB RAM 512GB SSD»), armado
// SOLO con lo que dice el título de la publicación. null = no se reconoce y queda el título tal cual.
// Sin imports: bot/tests lo ejecuta directo con node.

// HP, BGH, Likon, etc. no están en las listas a propósito (marcas que no se destacan).
const MARCAS = ['Samsung', 'LG', 'TCL', 'Philips', 'Noblex', 'Philco', 'Hisense', 'RCA', 'Enova', 'Lenovo', 'Asus', 'Acer', 'Dell', 'Exo', 'Gafa', 'Drean', 'Whirlpool', 'Electrolux', 'Beko', 'Patrick', 'Midea', 'Surrey', 'Hitachi', 'Sansei', 'Hyundai', 'Sanyo', 'Siam', 'Candy', 'Kanji']

const marcaDe = (t: string) => MARCAS.find(m => new RegExp(`\\b${m}\\b`, 'i').test(t))

/** Une la base con las especificaciones que entren en `max`, en orden de importancia. */
function armar(base: (string | undefined)[], extras: (string | undefined | false | null)[], max: number): string {
  let n = base.filter(Boolean).join(' ')
  for (const e of extras) if (e && n.length + 1 + e.length <= max) n += ` ${e}`
  return n
}

const gb = (n: string, u = 'GB') => `${n}${u.toUpperCase()}`

function notebook(t: string, max: number) {
  const cpu = t
    .match(/\b(?:core ultra [579]|core [357]|(?:core )?i[3579]|ryzen ?[3579]|celeron)\b/i)?.[0]
    .replace(/^(core )?(?=i\d)/i, '')
    .replace(/^i/i, 'i')
    .replace(/ryzen ?/i, 'Ryzen ')
    .replace(/core ultra/i, 'Core Ultra')
    .replace(/^core/i, 'Core')
    .replace(/celeron/i, 'Celeron')
  const ram = (t.match(/\b(\d{1,2}) ?gb(?: de)? (?:ram|ddr[45])/i) ?? t.match(/\bram (\d{1,2}) ?gb/i) ?? t.match(/\b(4|8|12|16|24|32|64) ?gb\b/i))?.[1]
  const ssd = t.match(/\b(\d{3}(?= ?gb)|[124](?= ?tb)) ?(gb|tb) ?(?:de )?ssd/i) ?? t.match(/\bssd (?:de )?(\d{3}(?= ?gb)|[124](?= ?tb)) ?(gb|tb)/i)
  if (!cpu || !ram) return null
  const placa = t.match(/\brtx ?(\d{4})/i)?.[1]
  return armar(['Notebook', marcaDe(t), cpu, `${ram}GB RAM`], [ssd && `${gb(ssd[1], ssd[2])} SSD`, placa && `RTX ${placa}`], max)
}

const MODELOS: [RegExp, string][] = [
  [/\biphone (\d{2}e?|air|se|x[sr]?)( pro max| pro| plus| mini| air)?\b/i, 'iPhone'],
  [/\bgalaxy (z (?:flip|fold) ?\d|[ams]\d{2}(?: ?(?:ultra|plus|fe)\b|\+)?)/i, 'Samsung Galaxy'],
  [/\b(?:moto|motorola) (g ?\d{2}(?: power| max| plus)?|edge \d{2}(?: fusion| pro| neo)?)\b/i, 'Motorola'],
  [/\b(redmi(?: note)? \d{2}[a-z]?(?: pro)?(?: plus|\+)?)/i, 'Xiaomi'],
]
const PALABRAS: Record<string, string> = { pro: 'Pro', max: 'Max', plus: 'Plus', mini: 'mini', air: 'Air', ultra: 'Ultra', fe: 'FE', z: 'Z', flip: 'Flip', fold: 'Fold', edge: 'Edge', fusion: 'Fusion', neo: 'Neo', power: 'Power', redmi: 'Redmi', note: 'Note', se: 'SE', x: 'X', xs: 'XS', xr: 'XR' }
const capitalizar = (s: string) => s.trim().split(/\s+/).map(w => PALABRAS[w.toLowerCase()] ?? (/^\d+e$/i.test(w) ? w.toLowerCase() : w.toUpperCase())).join(' ')

function celular(t: string, max: number) {
  // Accesorios, relojes, tablets y combos no son «un celular».
  if (/^(funda|vidrio|protector|cargador|combo|kit|tablet|reloj|smartwatch|auricular|soporte|cable|bateria|pantalla|modulo)\b|\b(tab|watch|book|buds)\d*\b|\bpara (iphone|samsung|motorola)/i.test(t)) return null
  for (const [re, marca] of MODELOS) {
    const m = t.match(re)
    if (!m) continue
    const modelo = capitalizar(m.slice(1).filter(Boolean).join(' ')).replace(/^G ?(?=\d)/, 'Moto G')
    const par = t.match(/\b(64|128|256|512) ?\/ ?(\d{1,2}) ?gb/i) // «256/8 GB»
    const ram = marca === 'iPhone' ? undefined : (t.match(/\b(\d{1,2}) ?gb(?: de)? ram\b/i)?.[1] ?? par?.[2])
    const disco = par ? gb(par[1]) : (t.match(/\b(64|128|256|512) ?gb\b/i)?.[1].concat('GB') ?? (/\b1 ?tb\b/i.test(t) ? '1TB' : undefined))
    const usado = /reacondicionado/i.test(t) ? 'reacondicionado' : /\busado\b/i.test(t) ? 'usado' : undefined
    // El estado va en la base: nunca se puede perder por falta de lugar.
    return armar([marca === 'iPhone' ? 'iPhone' : `Celular ${marca}`, modelo, usado], [disco, ram && `${ram}GB RAM`, /\b5g\b/i.test(t) && '5G'], max)
  }
  return null
}

function tele(t: string, max: number) {
  if (/^(combo|soporte|control|rack|mesa|antena|cable)\b/i.test(t)) return null
  const pulgadas = t.match(/(?:^|\s)(24|32|39|40|42|43|48|50|55|58|60|65|70|75|77|85|86|98)(?=$|\s|["”']| ?pulg)/i)?.[1]
  if (!pulgadas) return null
  const res = /\b4k\b/i.test(t) ? '4K' : /full ?hd|\bfhd\b/i.test(t) ? 'Full HD' : /\bhd\b/i.test(t) ? 'HD' : undefined
  const panel = ['Mini LED', 'QNED', 'OLED', 'QLED'].find(p => new RegExp(`\\b${p.replace(' ', ' ?')}\\b`, 'i').test(t))
  if (!res && !marcaDe(t)) return null
  return armar(['Smart TV', pulgadas, res, marcaDe(t)], [panel, /google tv/i.test(t) && 'Google TV', /roku/i.test(t) && 'Roku'], max)
}

function aire(t: string, max: number) {
  const portatil = /port[aá]til/i.test(t)
  const frigorias = t.match(/\b(\d\.?\d{3}) ?(?:frigor[ií]as|fg\b)/i)?.[1].replace('.', '')
  const watts = t.match(/\b(\d{4}) ?w\b/i)?.[1]
  const tipo = portatil ? 'portátil' : /split/i.test(t) ? 'split' : /ventana/i.test(t) ? 'de ventana' : undefined
  if (!frigorias && !watts && !marcaDe(t)) return null
  return armar(
    ['Aire acondicionado', tipo, /inverter/i.test(t) ? 'inverter' : undefined],
    [frigorias ? `${frigorias} frigorías` : watts && `${watts}W`, marcaDe(t), /fr[ií]o ?[\/y -]? ?calor|\bf\/c\b/i.test(t) && 'frío calor'],
    max,
  )
}

function heladera(t: string, max: number) {
  if (/port[aá]til|^mini\b|frigobar/i.test(t)) return null
  const litros = t.match(/\b(\d{3}) ?(?:l|lts?|litros)\b/i)?.[1]
  if (!litros && !marcaDe(t)) return null
  return armar(
    ['Heladera', /no ?frost|\bnf\b/i.test(t) ? 'no frost' : undefined, /inverter/i.test(t) ? 'inverter' : undefined],
    [marcaDe(t), litros && `${litros} litros`, /side by side/i.test(t) && 'side by side', /bottom/i.test(t) && 'freezer abajo'],
    max,
  )
}

export function nombreBusqueda(titulo: string, max = 48): string | null {
  const t = titulo.replace(/\s+/g, ' ').trim()
  if (/^(combo|kit)\b/i.test(t)) return null
  if (/^notebook\b/i.test(t)) return notebook(t, max)
  if (/^aire acondicionado\b/i.test(t)) return aire(t, max)
  if (/^heladera\b/i.test(t)) return heladera(t, max)
  if (/smart ?tv|^(led )?(smart )?(tv|televisor)\b/i.test(t.slice(0, 45))) return tele(t, max)
  return celular(t, max)
}
