import Link from 'next/link'
import { FilaTarjetas } from '@/components/CarruselRegalos'
import { tarjetasMasVendido } from '@/lib/lo-mas-vendido'

/** «Lo más vendido» (lib/lo-mas-vendido.ts). Mismo formato que CarruselRegalos. */
export default function LoMasVendido({ seccion = 'lo_mas_vendido_home' }: { seccion?: string }) {
  return (
    <section aria-labelledby="lo-mas-vendido" data-seccion={seccion} className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
      <h2 id="lo-mas-vendido" className="font-display text-lg sm:text-xl font-black">🛒 Lo más vendido</h2>
      <p className="mt-0.5 text-base text-zinc-400">Para la casa, el gimnasio, el auto y el taller. Tocá uno para ver el precio y su historial.</p>
      <FilaTarjetas items={tarjetasMasVendido()} />
      <p className="mt-1 text-sm font-bold">
        <Link href="/lo-mas-vendido" className="inline-flex min-h-11 items-center text-yellow-400 hover:text-yellow-300">Regalos top con precio leído hoy →</Link>
      </p>
    </section>
  )
}
