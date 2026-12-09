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
  { nombre: 'Placard Madesa Austin puertas corredizas', slug: 'placard-madesa-austin-4-puertas-corredizas-3-cajones-blanco-mla23997751', respaldo: buscar('placard madesa') },
  { nombre: 'Heladera Drean No Frost 415 L', slug: 'heladera-con-freezer-no-frost-415l-drean-rdp410zrt-color-mla51663371', respaldo: '/categoria/heladeras' },
  { nombre: 'Neumático Kumho Ecsta HS52 215/50 R17', slug: 'neumatico-kumho-ecsta-hs52-215-50r17-indice-de-velocidad-mla28619178', respaldo: buscar('kumho') },
  { nombre: 'MacBook Neo 13 pulgadas', slug: 'apple-2026-macbook-neo-de-13-pulgadas-chip-a18-mla1066172678', respaldo: '/categoria/notebooks' },
  { nombre: 'Cinta de correr Overtech OV-380X', slug: 'cinta-de-correr-overtech-ov-380x-2hp-12-km-mla80550873', respaldo: buscar('cinta de correr') },
  { nombre: 'iPhone 17 256 GB', slug: 'apple-iphone-17-256-gb-negro-distribuidor-autorizado-mla1055308917', respaldo: buscar('iphone 17') },
  { nombre: 'Sony PlayStation 5 Slim 1 TB', slug: 'sony-playstation-5-slim-1tb-standard-color-blanco-mla28616777', respaldo: buscar('playstation 5') },
]

export const tarjetasMasVendido = () => tarjetasRegalo(LO_MAS_VENDIDO)
