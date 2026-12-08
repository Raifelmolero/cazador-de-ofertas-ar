// Cursos online de /cursos. La guía de repostería usa la tarjeta del primero.
export const CURSOS = [
  {
    titulo: 'Repostería Vegana',
    paraQuien: 'Para quien quiere hacer cosas dulces sin huevo ni lácteos, en la cocina de su casa. Sirve si recién arrancás o si querés sumar recetas veganas.',
    url: 'https://go.hotmart.com/F108846435J',
  },
  {
    titulo: 'Máster de Ojos (maquillaje)',
    paraQuien: 'Para quien quiere mejorar el maquillaje de ojos paso a paso. Sirve para maquillarte vos o para empezar a maquillar a otras personas.',
    url: 'https://go.hotmart.com/B108846451X',
  },
  {
    titulo: 'La Biblia del Dropshipping',
    paraQuien: 'Para quien quiere entender cómo vender por internet sin tener stock propio. Pensado para evaluar este modelo antes de poner en marcha una tienda.',
    url: 'https://go.hotmart.com/W108846463I',
  },
  {
    titulo: 'Marketing MasterBox',
    paraQuien: 'Para quien tiene un emprendimiento y quiere aprender a promocionarlo en internet. También para quien quiere formarse en marketing digital.',
    url: 'https://go.hotmart.com/C100778057T',
  },
]

export default function TarjetaCurso({ curso }: { curso: (typeof CURSOS)[number] }) {
  return (
    <div className="flex flex-col rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
      <h3 className="font-display text-lg font-black text-zinc-50 mb-2">{curso.titulo}</h3>
      <p className="text-sm text-zinc-400 leading-relaxed mb-4 flex-1">{curso.paraQuien}</p>
      <a
        href={curso.url}
        target="_blank"
        rel="sponsored nofollow noopener"
        className="flex min-h-11 items-center justify-center rounded-xl bg-yellow-400 px-4 py-2 font-black text-black hover:bg-yellow-300"
      >
        Ver curso
      </a>
    </div>
  )
}
