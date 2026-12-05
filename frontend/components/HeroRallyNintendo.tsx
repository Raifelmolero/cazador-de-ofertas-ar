import Image from 'next/image'
import Link from 'next/link'

// Hero del Rally Nintendo (5 al 19/12) arriba de todo en la home de ofertas (/hoy).
// Para actualizar precios: cambiá SOLO este objeto. Las fotos viven en public/img/rally-nintendo/.
// Variante de animación: <HeroRallyNintendo variant="B" /> en app/hoy/page.tsx (A = default).
export const RALLY_NINTENDO = {
  // Último instante del 19/12 en hora argentina (UTC-3).
  fin: '2026-12-20T03:00:00Z',
  visto: '4/12',
  tienda: 'Tienda oficial Nintendo',
  productos: [
    {
      nombre: 'Switch 2 + EA Sports FC 27',
      img: '/img/rally-nintendo/switch2-fc27.webp',
      ancho: 821,
      alto: 721,
      precio: 1599999,
      antes: 1869999,
      cuotas: 12,
      cuota: 133333,
      medio: 'sin interés con Mastercard, Cabal, Argencard o Diners',
      sello: 'Incluye el juego EA Sports FC 27',
      href: '/precio/consola-nintendo-switch-2-juego-descargable-ea-sports-fc-27-mla80242009',
    },
    {
      nombre: 'Switch 2 + Mario Kart World',
      img: '/img/rally-nintendo/switch2-mario-kart.webp',
      ancho: 821,
      alto: 721,
      precio: 1536267,
      antes: 1869999,
      cuotas: 12,
      cuota: 128022,
      medio: 'sin interés con Mastercard, Cabal, Argencard o Diners',
      sello: 'Incluye Mario Kart World + 3 meses de Switch Online',
      href: '/precio/consola-nintendo-switch-2-juego-descargable-mario-kart-world-mla80242025',
    },
  ],
}

const SECCION = 'hero-rally-nintendo'
const pesos = (n: number) => '$' + n.toLocaleString('es-AR')
type Producto = (typeof RALLY_NINTENDO.productos)[number]

function Tarjeta({ p, principal, variant }: { p: Producto; principal: boolean; variant: 'A' | 'B' }) {
  return (
    <div className="flex h-full flex-col rounded-3xl border-4 border-[#FFD400] bg-white p-2 text-zinc-900 shadow-[0_8px_0_#9b000c] sm:p-4">
      <div className="relative mx-auto aspect-square w-full max-w-[12rem] sm:max-w-[22rem]">
        <Image
          src={p.img}
          alt={p.nombre}
          fill
          priority={principal}
          sizes={variant === 'B' ? '(min-width: 640px) 22rem, 80vw' : '(min-width: 640px) 22rem, 45vw'}
          className="object-contain"
        />
      </div>
      <p className="mt-2 font-display text-lg font-extrabold leading-tight sm:text-xl">{p.nombre}</p>
      <p className="mt-1 self-start rounded-lg bg-[#E60012] px-2 py-0.5 text-sm font-bold text-white">{p.sello}</p>
      <p className="mt-1 text-sm text-zinc-500 line-through tabular-nums">{pesos(p.antes)}</p>
      <p className={`${variant === 'A' ? 'brillo-minimo' : ''} mt-1 self-start rounded-xl bg-[#FFD400] px-1.5 font-display text-3xl font-black tabular-nums leading-snug sm:text-4xl`}>
        {pesos(p.precio)}
      </p>
      <p className={`${variant === 'B' ? 'rn-late' : ''} mt-2 self-start rounded-2xl bg-[#0058D6] px-2.5 py-1 text-sm font-bold leading-snug text-white`}>
        {p.cuotas} cuotas de {pesos(p.cuota)} {p.medio}
      </p>
      <div className="mt-auto pt-3">
        <Link
          href={p.href}
          data-seccion={SECCION}
          className="presionable rn-cta flex min-h-14 items-center justify-center rounded-full bg-[#E60012] px-3 text-center font-display text-base font-black leading-tight text-white hover:bg-[#c4000f] sm:text-lg"
        >
          Ver precio y cuotas →
        </Link>
      </div>
    </div>
  )
}

export default function HeroRallyNintendo({ variant = 'A' }: { variant?: 'A' | 'B' }) {
  // Página estática: se evalúa en cada deploy. El script de abajo lo esconde si el deploy quedó viejo.
  // eslint-disable-next-line react-hooks/purity -- corte de fecha intencional en página estática
  if (Date.now() > Date.parse(RALLY_NINTENDO.fin)) return null
  const [principal, segunda] = RALLY_NINTENDO.productos

  return (
    <>
      <section
        id={SECCION}
        data-seccion={SECCION}
        aria-labelledby="rn-titulo"
        className="rn-fondo relative flex min-h-0 flex-col justify-center overflow-hidden border-b-4 border-[#FFD400] px-4 py-5 pb-24 sm:min-h-[calc(100svh-7rem)] sm:py-10"
      >
        {variant === 'A' && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {[
              ['left-[6%] top-[8%]', '0s'],
              ['right-[8%] top-[14%]', '-1.5s'],
              ['left-[12%] bottom-[12%]', '-3s'],
              ['right-[14%] bottom-[22%]', '-2s'],
              ['left-1/2 top-[3%]', '-4s'],
            ].map(([pos, demora]) => (
              <span key={pos} style={{ animationDelay: demora }} className={`rn-estrella absolute text-2xl text-[#FFD400] sm:text-4xl ${pos}`}>★</span>
            ))}
          </div>
        )}

        <div className="relative mx-auto w-full max-w-5xl">
          <p className="text-center text-sm font-bold uppercase tracking-widest text-[#FFD400]">
            {RALLY_NINTENDO.tienda}
          </p>
          <h2 id="rn-titulo" className="mt-1 text-center font-display text-4xl font-black leading-none text-white [text-shadow:0_4px_0_#9b000c] sm:text-7xl">
            Nintendo <span className="text-[#FFD400]">Switch 2</span>
          </h2>
          <p className="mt-2 text-center font-display text-xl font-black text-white sm:text-3xl">El regalo ideal para Navidad</p>

          {variant === 'A' ? (
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-6">
              <div className="rn-entra-izq">
                <Tarjeta p={principal} principal variant="A" />
              </div>
              <div className="rn-entra-der">
                <Tarjeta p={segunda} principal={false} variant="A" />
              </div>
            </div>
          ) : (
            <div className="rn-carrusel mx-auto mt-5 grid max-w-md gap-4">
              {RALLY_NINTENDO.productos.map((p, i) => (
                <div key={p.href} className={`rn-slide ${i === 1 ? 'rn-slide-2' : ''}`}>
                  <Tarjeta p={p} principal={i === 0} variant="B" />
                </div>
              ))}
            </div>
          )}

          <p className="mt-4 text-center text-xs text-white/80">
            Precio verificado el {RALLY_NINTENDO.visto}; puede cambiar.
          </p>
        </div>
      </section>
      {/* Si el último deploy fue antes del fin del rally, se esconde igual en el navegador. */}
      <script
        dangerouslySetInnerHTML={{
          __html: `if(Date.now()>${Date.parse(RALLY_NINTENDO.fin)}){var e=document.getElementById('${SECCION}');if(e)e.style.display='none'}`,
        }}
      />
    </>
  )
}
