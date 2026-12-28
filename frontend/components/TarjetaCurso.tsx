// Cursos online de Hotmart que recomendamos en /cursos y al lado de su categoría.
// Los links son de afiliado de Hotmart (go.hotmart.com), tal cual los da el panel:
// no editarlos. Sin precios: cambian según el país y la moneda de quien compra.
export type Curso = {
  titulo: string
  paraQuien: string
  url: string
  /** Slug de /categoria/[slug] donde también se muestra. */
  categoria?: string
  /** Etiqueta corta para la tarjeta. */
  tema: string
}

export const CURSOS: Curso[] = [
  {
    titulo: 'De cero a crack en fotografía',
    paraQuien: 'Para quien se compró una cámara o un celular con buena cámara y quiere sacar mejores fotos: luz, encuadre y edición, desde lo básico.',
    url: 'https://go.hotmart.com/C109171586D',
    categoria: 'celulares',
    tema: 'Fotografía',
  },
  {
    titulo: 'Fotografía con celular (curso básico)',
    paraQuien: 'Para aprovechar la cámara del celular que ya tenés: más de 34 clases en video, con prácticas y corrección de tus fotos.',
    url: 'https://go.hotmart.com/P109157783S',
    categoria: 'celulares',
    tema: 'Fotografía',
  },
  {
    titulo: 'Ensamble de computadores',
    paraQuien: 'Para quien quiere armar su propia PC: qué hace cada pieza, cómo elegirlas según el uso (juegos, trabajo o estudio) y cómo armarla paso a paso.',
    url: 'https://go.hotmart.com/E109171590V',
    categoria: 'gamer',
    tema: 'Armar tu PC',
  },
  {
    titulo: 'Técnico en reparación y mantenimiento de PC y laptops',
    paraQuien: 'Para cuidar tu notebook o PC y resolver fallas comunes vos mismo: instalación, limpieza, diagnóstico y reparación.',
    url: 'https://go.hotmart.com/P109171598M',
    categoria: 'notebooks',
    tema: 'Reparar PC',
  },
  {
    titulo: 'CapCut Experto (en la compu)',
    paraQuien: 'Para editar videos y reels con CapCut desde la computadora: cortes, textos, música y efectos, aunque nunca hayas editado.',
    url: 'https://go.hotmart.com/N109171605T',
    categoria: 'notebooks',
    tema: 'Edición de video',
  },
  {
    titulo: 'Inglés en 30 días con Natalie',
    paraQuien: 'Para arrancar o retomar el inglés con un método de 30 días, a tu ritmo y desde el celular o la compu.',
    url: 'https://go.hotmart.com/J109157913M',
    tema: 'Inglés',
  },
  {
    titulo: '150 recetas para airfryer',
    paraQuien: 'Para sacarle el jugo a la freidora de aire: 150 recetas de distintos países, en un recetario interactivo.',
    url: 'https://go.hotmart.com/H109171606T',
    categoria: 'freidoras-de-aire',
    tema: 'Cocina',
  },
  {
    titulo: 'Repostería Vegana',
    paraQuien: 'Para quien quiere hacer cosas dulces sin huevo ni lácteos, en la cocina de su casa. Sirve si recién arrancás o si querés sumar recetas veganas.',
    url: 'https://go.hotmart.com/F108846435J',
    tema: 'Cocina',
  },
  {
    titulo: 'Máster de Ojos (maquillaje)',
    paraQuien: 'Para quien quiere mejorar el maquillaje de ojos paso a paso. Sirve para maquillarte vos o para empezar a maquillar a otras personas.',
    url: 'https://go.hotmart.com/B108846451X',
    tema: 'Maquillaje',
  },
  {
    titulo: 'La Biblia del Dropshipping',
    paraQuien: 'Para quien quiere entender cómo vender por internet sin tener stock propio. Pensado para evaluar este modelo antes de poner en marcha una tienda.',
    url: 'https://go.hotmart.com/W108846463I',
    tema: 'Emprender',
  },
  {
    titulo: 'Marketing MasterBox',
    paraQuien: 'Para quien tiene un emprendimiento y quiere aprender a promocionarlo en internet. También para quien quiere formarse en marketing digital.',
    url: 'https://go.hotmart.com/C100778057T',
    tema: 'Emprender',
  },
]

export const cursosDeCategoria = (slug: string) => CURSOS.filter(c => c.categoria === slug)

export const cursoPorTitulo = (titulo: string) => CURSOS.find(c => c.titulo === titulo)

export default function TarjetaCurso({ curso, seccion }: { curso: Curso; seccion?: string }) {
  return (
    <div className="flex flex-col rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
      <p className="text-[11px] font-bold uppercase tracking-wide text-yellow-400/80 mb-1">{curso.tema}</p>
      <h3 className="font-display text-lg font-black text-zinc-50 mb-2">{curso.titulo}</h3>
      <p className="text-sm text-zinc-400 leading-relaxed mb-4 flex-1">{curso.paraQuien}</p>
      <a
        href={curso.url}
        target="_blank"
        rel="sponsored nofollow noopener"
        data-evento="curso_hotmart"
        data-seccion={seccion}
        className="flex min-h-11 items-center justify-center rounded-xl bg-yellow-400 px-4 py-2 font-black text-black hover:bg-yellow-300"
      >
        Ver curso
      </a>
    </div>
  )
}
