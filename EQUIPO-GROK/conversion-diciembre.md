# Conversión diciembre 2026: 5 mejoras chicas y baratas

Fecha: 1/12/2026. Autor: Crecimiento. Pedido: Director. Solo propuesta: **sin código, sin merge ni deploy**.
Base de lectura: `main` (`55501334`, 1/12) más los PR abiertos #108, #109, #110 y #111, y el sitio en vivo (curl, 1/12 por la tarde).
Tope Vercel (~USD 30/mes, deploy agrupado semanal): todo lo de abajo es estático o de build; no agrega funciones, cron ni ISR.

## 0. Por qué calcml está en 0 % (leído en el código y en el sitio en vivo)

No es un link roto ni un CTA faltante. Son tres cosas:

1. **Público equivocado.** calculadoraml.com.ar atiende a vendedores que calculan comisiones y analizan publicaciones; no a gente que va a comprar. El panel de ML solo paga una compra hecha por quien hizo el clic. Sin esa compra no hay comisión. Según los comentarios del código: 18-24/11 calcml tuvo 791 clics y 0 ventas, contra `sitio` con 225 clics y 23 unidades (10,2 %); el acumulado que se cita es de 1.605 clics y el del Director de 1.755. Antes del 25/11 el botón grande iba a `mercadolibre.com.ar/ofertas` (un listado, no un producto).
2. **La fuga ya se tapó (26-27/11) y por eso el panel no va a mover la aguja.** Hoy, en el HTML en vivo, los 48 links a ML de la home de la calculadora van **sin** `matt_word` ni `matt_tool` (`sinAfiliado` en `lib/afiliado.ts`), y el cuadro de «oferta destacada» manda a páginas del sitio de ofertas, no a ML. Quien llega al sitio de ofertas desde la calculadora compra con la etiqueta `sitio`. Resultado: la etiqueta `calcml` queda casi sin clics por diseño. Su «0 %» ya no mide nada: no sirve como KPI.
3. **Hueco desde el 30/11.** El aviso amarillo de Black Friday arriba de las calculadoras (`AvisoBFCalculadora`) se apagó solo el 30/11. Hoy las páginas de la calculadora no tienen ningún puente arriba hacia el sitio que convierte. El reemplazo (`AvisoOfertasCalculadora`) está en **#111**, que sale con el deploy del 2/12.

**KPI nuevo para calcml:** clics del botón `calcml_oferta_boton` y visitas al sitio con `utm_source=calcml` (Clarity y Vercel Analytics), y las ventas `sitio` de esas visitas. No mirar la etiqueta `calcml` del panel.

## Ya en curso (no repetir)
- #111: aviso post-BF arriba de las calculadoras, Navidad/Verano en `/hoy` y `/regalos-navidad`, guías nuevas de diciembre.
- #109 y #110: precio «actualizado hoy», flag `proEnCalculadoras()` (apagado), Navidad por presupuesto.
- Decisión de 26/11, no re-litigar: los links de análisis de la calculadora van a ML sin etiqueta.

## Las 5 mejoras (de mayor a menor impacto)

### 1. calcml: venderle a los vendedores, no a compradores (Pack Vendedor `/pro`)
- **Problema:** calcml tiene la mayor audiencia de clics (3,5 veces los de `sitio` en 18-24/11) y ML solo le paga si alguien compra. Hoy no hay ningún camino de pago: `/pro` es un borrador `noindex` y sin links, sin link de cobro ni precio.
- **Cambio:**
  - `frontend/lib/pro.ts`: cargar `MP_LINK_PACK` y `PRECIO_PACK`. Versión USD por Polar o Gumroad como segundo botón (link externo, sin código de servidor).
  - `frontend/app/pro/page.tsx`: sacar `noindex` y agregarla al sitemap de calc (`app/sitemap-calc/sitemap.ts`).
  - Componente nuevo chico, tipo `CtaPackVendedor`, debajo del resultado de `CalculadoraComisiones`, `CalculadoraPrecioVenta`, `CalculadoraEnvioGratis`, `CalculadoraCuotas` y de `app/calculadora/[id]/page.tsx`.
  - El flag `proEnCalculadoras()` hoy **reemplaza** el cuadro de ofertas. Recomiendo que se sume: dejar el puente al sitio de ofertas (único canal probado) y agregar el pack debajo.
- **Impacto estimado: el de mayor techo, y el único monetizable en calcml.** Hoy son $0 por esa audiencia. Fórmula: visitas semanales × % que abre `/pro` × % que paga × precio. No hay dato de precio ni de visitas a `/pro`, así que no doy cifra; como orden de magnitud, cada venta del pack es una venta que hoy no existe, y cambia el 0 % por una conversión medible (con un `data-evento` propio en el botón, como los otros CTA).
- **Esfuerzo:** S de código, pero **bloqueado por Raifel** (link de cobro, precio, OK al copy). Plan de cobro en USD aparte.
- **Vercel:** $0. Es estático; la env var del flag, si se usa, entra en el próximo build agrupado.

### 2. Sitio: las categorías de verano están vacías justo en diciembre
- **Problema:** `/mejores/mejores-ventiladores` dice «Hoy no hay ofertas verificadas» (0 productos; el catálogo `productos_rentables.json` tiene 0 ventiladores). Piletas tiene 4 productos en la comparativa y aires 3, contra 12 en notebooks, celulares, TV y freidoras. Verano es la mitad del pico de diciembre (`categorias-prioritarias.json` marca climatización con +205 % de crecimiento) y esas URLs se están pidiendo a Google ahora.
- **Cambio:**
  1. Datos (sin build): cargar 8-10 ventiladores, 6 piletas y aires de ticket medio con el flujo existente de ofertas manuales (commits `oferta manual:`, que no disparan build). Lectura desde el navegador de Raifel, no desde el servidor.
  2. Código (`frontend/app/mejores/[slug]/page.tsx` y `lib/cta-destacados.ts`): si la comparativa tiene menos de 4 productos, mostrar el link `busquedaML(...)` (`lib/afiliado.ts`) como botón amarillo grande «Ver ventiladores en Mercado Libre» arriba. Hoy es un link chico al pie. Si hay 0, ocultar el «0 en la comparativa».
- **Impacto estimado:** alto y seguro. Son las páginas con búsqueda de temporada que hoy dan 0 clics por no tener nada para clickear. Sin cifra propia: con la conversión de `sitio` (6-8 %) cada 100 clics salientes son 6-8 pedidos.
- **Esfuerzo:** S (datos) + S (código).
- **Vercel:** $0. Los datos no buildean; el cambio de código sale en el deploy semanal.

### 3. Sitio: 29 guías muestran productos que no tienen que ver
- **Problema:** `app/guias/[slug]/page.tsx` (~líneas 169-175) usa de reserva `getOfertas().filter(p => p.minimo_historico).slice(0, 4)` cuando la guía no tiene comparativa. Verificado en vivo (1/12): 29 de 152 guías muestran la misma tira «HOY EN SU PRECIO MÁS BAJO» con un colchón y tres notebooks (por ejemplo `que-auriculares-comprar`, `que-soldadora-comprar`, `que-cochecito-de-bebe-comprar`, `ps5-digital-standard-o-pro`). Además esa tira alimenta la barra fija del celular (`CtaFijoML`, `sticky_guia`) con un producto sin relación. En otras con comparativa se cuelan accesorios: las guías de aires muestran «Limpiadora a vapor»; la de monitor muestra PC armadas. Seis de las guías nuevas de diciembre (#111: regalos tecnológicos para hombre, mujer y chicos, auriculares, smartwatch y hasta 100 mil) no declaran `comparativa` y van a caer en lo mismo.
- **Cambio:**
  - En esa misma página, reemplazar la reserva por `candidatasDeCategoria` (`lib/prioridades.ts`) filtrada por `g.categoria` y `precioReciente` (`lib/queconviene.ts`).
  - Si no hay candidatas de la categoría, no mostrar la tira ni la barra fija.
  - Agregar un filtro de accesorios por título para comparativas.
  - Completar `comparativa` o `categoria` en las guías nuevas.
- **Impacto estimado:** medio-alto. Las guías son la puerta SEO (la indexación diaria las prioriza) y hoy el primer producto que ve un visitante de `que-auriculares-comprar` es un colchón. Un botón que no corresponde al texto baja el clic; la barra fija del celular aparece en todo el scroll.
- **Esfuerzo:** S.
- **Vercel:** $0 (build; sale en el deploy semanal).

### 4. Sitio: «Top del finde» en `/hoy` está congelado en el 21-23/11
- **Problema:** `components/TopConcurso.tsx` + `data/top-concurso.json` es el top del concurso del 21-23/11, nunca se refresca. En vivo, el 1/12 en la parte alta de `/hoy` (el componente también se usa en `/black-friday`) dice «🏆 Top del finde» con precios «verificado 21/11» y «22/11», de hace 9-10 días. En martes, y fuera de la regla de 7 días que usan las otras tarjetas.
- **Cambio:** que `lib/topconcurso.ts` arme un «Top de la semana» desde el catálogo: ítems con `precio_visto` de 3 días o menos (`DIAS_PRECIO_RECIENTE`), ordenados por `prioridad`, sin marcas excluidas (`MARCAS_EXCLUIDAS_CTA`), 3 a 6 productos. Si no hay 3 frescos, ocultar el bloque. Cambiar el título a «Top de la semana». Mantener `corregirConcurso` para el tachado.
- **Impacto estimado:** medio. Es el bloque con más visibilidad del sitio y hoy muestra datos viejos; precios desactualizados cuestan clics y confianza (la promesa del sitio es «ofertas reales, verificadas»).
- **Esfuerzo:** S.
- **Vercel:** $0. Todo en build, sin función ni ISR.

### 5. calcml: que el puente al sitio no desaparezca ni siga mostrando rubros de Black Friday
- **Problema:** el cuadro de las calculadoras (`ctaCalculadora()` en `lib/calc-ofertas.ts`) se arma solo con productos de las landings BF (`RUBROS_CALC`) con precio visto de 7 días o menos. Si ninguno llega a esa edad, `armar()` devuelve `null` y **desaparece todo el bloque, incluidos los links a `/hoy`, `/mejores` y `/regalos-navidad`**. En vivo hoy sus 3 productos están verificados el 25/11 y 26/11: al límite. Y los rubros siguen siendo los de Black Friday (herramientas, freidoras), no Navidad ni verano.
- **Cambio:**
  - En `lib/calc-ofertas.ts`: si no hay productos, devolver igual el bloque con solo `ENLACES_CALCULADORA` (que no dependen de precio).
  - Pasar `RUBROS_CALC` a rubros de Navidad y verano ya existentes (notebooks, celulares, TV, ventiladores, aires, piletas) desde `lib/regalos-ticket-alto.ts` y `lib/verano-ticket-alto.ts`.
  - Verificar que `AvisoOfertasCalculadora` (#111) esté en el deploy del 2/12.
  - Revisar si `NEXT_PUBLIC_ML_ETIQUETA_CALC` sigue en `calcml` en Vercel: si es así, cualquier link con etiqueta `web` clickeado en la calculadora seguiría saliendo como `calcml`.
- **Impacto estimado:** medio, defensivo: protege el único puente de calcml al canal que convierte (~6-8 %). Sin cifra: depende de cuántas visitas pasan del botón `calcml_oferta_boton` al sitio, que todavía no se reporta.
- **Esfuerzo:** S.
- **Vercel:** $0 (build).

## Resumen

| # | Dónde | Cambio | Esfuerzo | Vercel |
|---|-------|--------|----------|--------|
| 1 | calcml | Pack Vendedor `/pro` con cobro, debajo del resultado de las calculadoras | S (bloqueado por Raifel) | $0 |
| 2 | sitio | Ventiladores/piletas/aires con productos + botón grande a la búsqueda en ML | S + S | $0 |
| 3 | sitio | Guías sin productos ajenos ni barra fija desubicada | S | $0 |
| 4 | sitio | «Top de la semana» fresco en `/hoy` | S | $0 |
| 5 | calcml | Puente que no desaparece, con rubros de Navidad y verano | S | $0 |

## Cómo se verificó
- Código: clon actualizado de `main` y ramas de los PR #108-#111.
- Sitio: `curl` a `cazadordeofertas.com.ar` y `calculadoraml.com.ar` (HTML público). Se recorrieron las 152 guías del sitemap. No se consultó Mercado Libre ni su API.
- No hay secretos ni IDs internos en este archivo.
