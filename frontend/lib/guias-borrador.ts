// Guías en BORRADOR (borrador: true): se abren por URL directa para revisarlas, con robots noindex.
// No van en GUIAS (lib/guias.ts), así que quedan fuera del sitemap (y por eso del IndexNow, que lo lee),
// de /guias, de llms.txt y de todos los listados. Para publicar una: sacarle `borrador`, moverla a su
// archivo de guías y sumar sus fechas a FECHAS_GUIAS.
import type { Guia } from './guias'

// 5/12/2026: guia-compatibilidad-nintendo-switch-2 publicada (pasó a lib/guias-tecno.ts). Sin borradores pendientes.
export const GUIAS_BORRADOR: Guia[] = []
