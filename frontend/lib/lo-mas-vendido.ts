// Bloque «Lo más vendido» del inicio y de /regalos-navidad (8/12). Orden fijo pedido por el dueño.
// Igual que carrusel-regalos.ts: precio y foto salen de la ficha /precio/<slug>, acá no se escriben.
import { tarjetasRegalo, type Regalo } from '@/lib/carrusel-regalos'

const buscar = (q: string) => `/buscar?q=${encodeURIComponent(q)}`

export const LO_MAS_VENDIDO: Regalo[] = [
  { nombre: 'Colchón Cannon Exclusive 2 plazas', slug: 'colchon-cannon-espuma-exclusive-2-plazas-140x190x25-color-beige-mla15539858', respaldo: '/categoria/colchones' },
  { nombre: 'Colchón Viggo Zafiro 140x190', slug: 'colchon-viggo-zafiro-140x190-cm-130-kg-alta-densidad-mla43424341', respaldo: '/categoria/colchones' },
  { nombre: 'Colchón Piero en caja 2 plazas', slug: 'piero-colchonbox-colchon-2-plazas-de-espuma-color-blanco-mla18567231', respaldo: '/categoria/colchones' },
  { nombre: 'Sommier y colchón Multiflex 2 plazas', slug: 'sommier-y-colchon-de-espuma-2-plazas-multiflex-sol-mla15751602', respaldo: buscar('sommier multiflex') },
  { nombre: 'Bicicleta Zoom by Venzo Lander rodado 29', slug: 'bicicleta-zoom-by-venzo-lander-29-21-velocidades-freno-mla69844251', respaldo: '/categoria/bicicletas' },
  { nombre: 'Placard Madesa Austin puertas corredizas', slug: 'placard-ropero-madesa-austin-puertas-corredizas-3-cajones-218cm-mla23998043', respaldo: buscar('placard madesa') },
  { nombre: 'Cinta de correr Randers 3.5 HP', slug: 'caminadora-electrica-randers-3-5hp-20km-h-150kg-peso-mla80651424', respaldo: buscar('randers') },
  { nombre: 'Neumático Kumho Ecsta HS52 215/50 R17', slug: 'neumatico-kumho-ecsta-hs52-215-50r17-indice-de-velocidad-mla28619178', respaldo: buscar('kumho') },
  { nombre: 'Grabadora y cortadora láser Atomstack', slug: 'grabadora-y-cortadora-laser-atomstack-swift-7w-30x30-mlau3428868954', respaldo: buscar('grabadora laser') },
  { nombre: 'Multigimnasio triple estación', slug: 'multigimnasio-triple-estacion-45kg-multifuncional-polea-gym-negro-rojo-mlau5787037836', respaldo: buscar('multigimnasio') },
  { nombre: 'iPhone 17 256 GB', slug: 'apple-iphone-17-256-gb-negro-distribuidor-autorizado-mla1055308917', respaldo: buscar('iphone 17') },
  { nombre: 'Sony PlayStation 5 Slim 1 TB', slug: 'sony-playstation-5-slim-1tb-standard-color-blanco-mla28616777', respaldo: buscar('playstation 5') },
]

export const tarjetasMasVendido = () => tarjetasRegalo(LO_MAS_VENDIDO)
