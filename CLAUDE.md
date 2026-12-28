# Cazador de Ofertas AR

Negocio de afiliados de Mercado Libre Argentina, 100% automatizado. Publica
ofertas en Telegram, Instagram y Threads con links de afiliado etiquetados por
canal, y tiene un sitio en Vercel con dos caras. El dueño (Raifel) opera todo
desde el teléfono: **respondele en español rioplatense (vos), directo y sin
tecnicismos innecesarios.**

## Arquitectura

- `bot/` — el corazón. `cazador_bot.py` corre en GitHub Actions 3×/día
  (12:00, 17:00, 21:00 ART; ver `.github/workflows/deals_bot.yml`): scrapea
  `mercadolibre.com.ar/ofertas` (20 páginas, ~600-700 productos, stdlib pura),
  filtra, publica. A la web van las de categoría de comisión alta + las 150
  mejores del resto, sin infladas (`select_site_deals`, ~280 productos).
  El ranking es por ganancia esperada (`ganancia_esperada`: precio × % de
  comisión estimado × fecha comercial, plus por mínimo histórico/relámpago).
  También lee ofertas relámpago y mantiene `frontend/data/seguimiento.json`
  (productos de ticket alto con serie diaria → páginas `/precio/[slug]`,
  persistentes 60 días). Comparativas en `/mejores/[slug]`.
  Leé `bot/README.md` — está al día y explica todo el sistema.
- `frontend/` — Next.js en Vercel. Dos caras en un deploy:
  `calculadoraml.com.ar` = calculadora de márgenes para revendedores;
  `/hoy` = ofertas del día para compradores (link-in-bio propio). El rewrite
  por hostname en `next.config.mjs` hace que la raíz del dominio de ofertas
  (default `cazadordeofertas.com.ar`, configurable con env `DEALS_HOST`)
  sirva `/hoy`.
- `bot/tests/` — tests de la lógica pura (link de afiliado, ofertas infladas,
  márgenes, parseo de ML, retención de media). Corren solos en Actions y a
  mano con `python -m unittest discover -s bot/tests -v`.
- Estado en `bot/state/` (posted_ids, posts_log, scan_log, price_history,
  metrics_log): lo commitean los workflows con `[skip ci]`. Esos commits y los
  merges NO redeployan (ver «Costos de Vercel» abajo): el sitio se actualiza
  cada 3 días con `deploy_agrupado.yml`, o a mano con workflow_dispatch.

## Costos de Vercel (regla, 2/11/2026; actualizada 25/11/2026)
Factura de USD 60 con USD 51 de Build CPU. Objetivo: ~USD 20/mes (Pro fijo; tope total USD 30). No re-litigar:
- Build Machine del proyecto = **Basic**; builds concurrentes desactivados; presupuesto USD 10.
- **Regla 25/11:** Vercel: nunca un deploy por merge; se acumulan merges y sale un solo deploy agrupado cada tanto para no pasarse de la cuota. El auto-deploy efectivo de main está apagado: `frontend/scripts/vercel-ignore.sh` solo buildea commits cuyo mensaje empieza con `deploy:`. Los merges, los `datos:` y los commits del bot no gastan Build CPU. Lo dispara `deploy_agrupado.yml` (cron `30 0 */3 * *`, cada 3 días, ~21:30 ART) solo si hubo cambios del sitio desde el último `deploy:`; también queda `workflow_dispatch` para forzarlo a mano. Commits intermedios siempre `datos:`. Ninguna tarea programada dispara deploys por su cuenta.
  Un workflow nuevo que commitee datos TIENE que usar un prefijo que no sea `deploy:` (`bot:`, `datos:`, `oferta manual:`, etc.).
- `generateStaticParams` sobre listas grandes siempre con `.slice()` (calculadora 200, precio 500);
  el resto se arma en la primera visita. Cargadores de JSON memoizados.

## Decisiones clave (no re-litigar)

- **Links de Mercado Libre (28/12/2026)**: SOLO los del generador de Afiliados
  (`meli.la`). Nada de armarlos, acortarlos ni redirigirlos por cuenta propia
  (ni `matt_word`/`matt_tool` a mano, ni Bitly, ni `/go/`, ni scripts que los
  generen). Se guardan en `frontend/data/links-oficiales.json` (productos) y
  `links-busqueda.json` (búsquedas y genérico). Se perdió la atribución por canal.
- **Historial de precios** (`price_history.json`): badge «📉 El precio más
  bajo que registramos» con ≥3 días de historia; descarta ofertas infladas
  (vistas ≥5% más baratas antes); mínimos históricos primeros en el ranking.
- **Todo best-effort**: IG/Threads caídos nunca frenan Telegram. Errores →
  alerta por privado al admin (chat 8701191351).
- **Cero mantenimiento** es el principio rector: tokens de IG/Threads se
  renuevan solos los lunes (`ig_token_refresh.yml`), reporte semanal los
  domingos 23:00 ART (`weekly_report.yml`) con métricas y «cacería de la
  semana», posts especiales manuales vía `special_post.yml`.

## Modo de trabajo

- El bot corre desde `main`: los cambios se desarrollan en la rama de la
  sesión y se mergean a `main` (modo aprobado por el dueño — sin PIs largos).
- Probar antes de mergear: tests sintéticos en Python + `npx next build` para
  el frontend. `DRY_RUN=1 python bot/cazador_bot.py` no publica (ojo: el
  sandbox remoto no llega a mercadolibre.com.ar, el scraper solo anda en
  Actions).
- Correr el bot a mano: Actions → Cazador Deals Bot → Run workflow (inputs
  para forzar IG/Threads). Los logs del job muestran el resumen de la corrida.

## Historia previa (sesión del 2026-07-19)

Bot multicanal completo, atribución por canal, historial de precios y reporte
semanal enriquecido, todo en producción. **`cazadordeofertas.com.ar` VIVO**:
registrado en nic.ar, delegado a los nameservers de Vercel, apex + www en el
proyecto; la raíz sirve la página de ofertas vía el rewrite. SEO armado
(canonical de `/hoy` → dominio nuevo, `robots.ts`, sitemap, footer con marca
propia, imagen OG dinámica). IG pasó a publicar 3×/día. Placas con el sello
rojo "CAZADO".

Ojo con `opengraph-image.tsx`: `@vercel/og` NO prerenderiza en Windows —
falla local con `TypeError: Invalid URL` en cualquier ruta, no es por
espacios. El build real de Vercel/Linux compila bien.

Los pendientes manuales de esa sesión (bios → dominio nuevo, etiqueta `web`
en el panel de ML) ya los hizo el dueño.

## Estado al 2026-07-26 (última sesión)

Sesión de optimización y deuda técnica, disparada por un mail de Vercel
avisando 75% de la cuota gratis de Image Optimization.

- **Fotos de producto sin optimizador de Vercel**: las imágenes de ML ya
  vienen comprimidas del CDN de ML, así que re-optimizarlas solo gastaba
  transformaciones (el bot trae fotos nuevas 3×/día, cada una es una
  transformación que nunca se cacheó). Van con `unoptimized`.
- **Sin ISR en `/` ni `/hoy`**: los datos son estáticos y cada push del bot
  ya redeploya, así que el `revalidate=3600` regeneraba sin nada nuevo que
  mostrar, gastando invocaciones.
- **Retención de 14 días para la media** (`_prune_old_media`). Cuidado: las
  placas/stories/reels se commitean **a propósito**, porque las APIs de
  IG/Threads exigen una URL pública y se usa `raw.githubusercontent`. NO
  gitignorearlas: rompe la publicación. Una vez publicado, IG sirve su copia
  y el archivo del repo ya no hace falta. La fecha se saca del **nombre**,
  no del mtime: en el runner todo tiene la fecha del checkout.
- **Frontend en Next 16 + React 19** (venía de Next 14.2.35). `params` ahora
  es `Promise` (se await-ea en `calculadora/[id]`); `next lint` ya no existe,
  se usa `eslint` directo con flat config en `eslint.config.mjs`.

El `npm audit` sigue marcando 4 highs: son `postcss` y `sharp` empaquetados
dentro de Next, más `brace-expansion` del herramental de dev. No se pueden
arreglar sin romper Next y ninguna corre en este sitio (estático, sin
optimizador de imágenes). No perder tiempo ahí.

`LastUpdated` ya no lee el reloj durante el render (leía `Date.now()` dos
veces, con lecturas distintas para el texto y el semáforo de "datos viejos");
ahora hay un solo `ahora` en estado que el intervalo refresca. El shuffle de
`ProductsGrid` sigue con un `eslint-disable` puntual y explicado — sortear
durante el render rompería la hidratación, que es justo lo que el efecto
evita. No es deuda pendiente, es intencional.

**CI nuevo**: `frontend_ci.yml` (build + lint, dispara con cambios en
`frontend/`) y `bot_tests.yml` (corre `bot/tests/`, dispara con cambios en
`bot/`). Ambos con `workflow_dispatch` para correrlos a mano. Los commits de
estado del bot llevan `[skip ci]` y no los despiertan.

**`scraper/` + `main.py` + `requirements.txt` borrados**: era la versión vieja
del scraper (playwright), reemplazada por el bot hace tiempo pero seguía
duplicando la fórmula de márgenes (mismas constantes copiadas en
`scraper/calculator.py` y `cazador_bot.py` — riesgo de desincronizarse en
silencio). `.env.example` estaba desactualizado (documentaba variables del
scraper muerto y le faltaban casi todas las del bot); reescrito con las 19
que el bot realmente lee.

### Los números de ML: cero tráfico orgánico, no es cosa del código

**Posts vs. audiencia (últimos 7 días, `bot/state/posts_log.jsonl`)**:
Telegram 100 posts (2 suscriptores), IG 42 entre feed/story/reel (1475
seguidores), Threads 21 (7 seguidores). El 61% del esfuerzo de publicación va
al canal más chico.

**Panel de afiliados de ML, mismos 7 días**: Telegram e Instagram con **0
clicks** cada uno. La única actividad fue la etiqueta `web` (7 clicks, 2
ventas) — y esas ventas las generó un amigo del dueño con un link pasado a
mano, no tráfico real. Ingreso orgánico real de la semana: **$0**.

Causa técnica identificada: Instagram no permite links clickeables en el
caption, y las stories del bot van sin link sticker (no se puede agregar por
API — no es algo para "arreglar" en código). El único camino clickeable desde
IG es la bio. El caption tenía el link de la bio **tercero**, después de tres
líneas promocionando Telegram. Reordenado: la bio va primero y sola: Telegram
queda en una línea al final (`ig_caption()`, con test que fija el orden).

**Bug real encontrado con captura de un post**: el caption y el primer
comentario automático escribían `@cazadordeofertasar` pensando en el canal de
Telegram, pero en Instagram cualquier `@algo` es una mención clickeable a un
perfil de Instagram — y existe una cuenta de IG homónima sin relación (18
seguidores, 0 posts). El click terminaba ahí, no en Telegram. Arreglado:
ahora dice `t.me/cazadordeofertasar` (sin `@`, no se autolinkea a ningún
perfil). **Ojo con esto en cualquier texto nuevo que mencione el handle de
Telegram** — nunca escribirlo con `@` en contenido que se publique en IG.

**Search Console** (ya conectado, no hace falta configurarlo — el dueño lo
hizo por su cuenta): 12 impresiones y 0 clicks en 7 días, posición promedio
12,7. Es lo esperable para un dominio con ~1 semana de vida — no hay atajo
técnico, la autoridad se construye en meses. Sin acción por ahora; revisar de
nuevo con más historia (3-4 semanas).

**Sitemap recortado**: sacadas las ~96 páginas `/calculadora/[id]` — rotan
~50% por corrida del bot (de 118 URLs vivas el 20/07, solo 29 seguían
respondiendo 6 días después) y apuntan a consultas sin volumen. Quedan las 2
URLs estables (`calculadoraml.com.ar` y `cazadordeofertas.com.ar`), que son
las que tienen que ganar las búsquedas genéricas. Las páginas de calculadora
siguen existiendo y navegables desde el sitio, solo se dejó de anunciarlas.

**Próximo hito**: con más historia en ML (30 días) y Search Console (3-4
semanas), decidir si vale la pena bajarle la cadencia a Telegram — hoy es
puro costo de mantenimiento sin contrapartida — y si Instagram empieza a
mover clicks reales a la bio con el caption reordenado.

## Estado al 2026-10-06 (sesión desde el celular, sin PC)

Leer `docs/HANDOFF-2026-10-06-celular.md` (detalle) y, para plata, `docs/PROYECCION-MENSUAL-2026-10-06.md`.

- **Números reales** (panel de afiliados de ML, 7 días hasta el 6/10): 409 clics, 62 pedidos,
  ganancia estimada $1.013.911. Conversión 15%, ~$2.480 por clic, ~$16.350 por pedido. Semana
  anterior: $1.102.009. **El cuello de botella es el tráfico, no la conversión.** Meta del dueño:
  +$10 M por mes; la proyección base da ~$4,6 M oct / $5,3 M nov / $4,7 M dic (optimista ~$7 M).
  Esos picos de eventos son supuestos: el sitio nunca pasó por un Cyber. El dueño cobra ~2 meses
  después (octubre se cobra a fin de diciembre).
- **Hecho hoy, todo en main**: 6 landings nuevas en `frontend/lib/landings.ts` (13 en total,
  enlazadas desde la home y listadas en llms.txt/llms-full.txt); botón «Avisame si baja» en las
  tarjetas de ticket alto + evento `alerta_click`; Día de la Madre con ticket alto primero y sin
  repetidos/no-regalos; lint de CI en verde.
- **Publicador de texto nuevo**: `bot/post_texto.py` + `post_texto.yml` + `bot/posts_texto/*.json`
  publica en Facebook (página) y Threads, sin afiliado. Siempre ensayar con `dry_run=true` primero.
  Post del estudio publicado el 06/10.
- **URL del estudio**: `/estudio/descuentos-inflados-mercado-libre` (NO existe `/estudio`).
- **Textos listos**: `docs/CYBER-POSTS-2026.md` (calendario 26/10-5/11, completar [corchetes] con
  productos reales; recordatorio puesto para el 31/10), `docs/MENCIONES-EXTERNAS-2026.md`
  (los publica el dueño a mano en grupos/foros; el bot no puede postear en grupos).
- **Decisiones pendientes del dueño**: test de Meta Ads (`docs/META-ADS-TEST-2026.md`, tope $10.000,
  26/10-4/11; crear la etiqueta `meta` en el panel de ML para medir pedidos), bajar la cadencia de
  Telegram (#27), cuenta de X con API (#23), Pinterest (#25).
- **Trello** nuevas: #24 alertas (ya existía el backend `bot/alertas.py`), #25 Pinterest,
  #26 menciones, #27 Telegram, #28 tráfico/Meta Ads, #29 conectores. Un comentario de prueba
  sobrante en #22 (marcado como borrable).
- **Ojo**: `bot/tests/test_atribucion.py` importa `pytest`; sin pytest da error de importación
  (no es regresión). En el sandbox remoto el sitio real no es alcanzable (proxy): verificar el
  deploy desde el teléfono/PC.

### Cierre del 2026-10-06 (noche)
- **Videos de ML en la web (tarjeta #30, EN ESTUDIO)**: el dueño quiere que los 2-3 primeros destacados de
  la web muestren el MISMO video de la publicación de ML (no videos nuestros ni los reels de IG). Se armó por
  error un generador propio y se revirtió (d9cf505): **no volver a generar videos**. Pruebas desde Actions
  (`bot/tools/probe_video_ml.py` + `probe_video_ml.yml`, solo lectura): el listado no trae video, las fichas no
  se sirven al runner (~41 KB iguales) y la API pública pide token (items 403, products 401). **No hay
  credenciales de la API de ML en el repo** (solo `ML_AFFILIATE_ID`). Siguiente paso: el dueño crea una app en
  developers.mercadolibre.com.ar y carga `ML_CLIENT_ID`/`ML_CLIENT_SECRET` como secrets del repo (nunca por chat).
- **Antes de publicar algo en público** (posts, anuncios): ensayar con `dry_run=true` y pedir permiso explícito.
  Los recordatorios `send_later` que disparan publicaciones pueden duplicarlas: cancelar el que ya no hace falta.
- **Recordatorio activo**: sáb 31/10 12:00 ART, cargar los posts del Cyber (`docs/CYBER-POSTS-2026.md`).
- Estado de `main` al cierre: CI de frontend en verde (último run: revert d9cf505). Trello: tarjetas #24 a #30 creadas.

## Estado al 2026-10-13 — ALERTA: ML bloquea al bot (leer primero)
Desde ~el 06/10 el scraping de `/ofertas` desde Actions devuelve la pantalla anti-bot:
el escaneo bajó de ~1.500 a ~48 productos, las publicaciones de 20–50/día a 4–21 y el
sitio quedó con 25 productos (antes ~280). La API oficial no rescata (403 de política
en highlights/items). Detalle, números y opciones: `docs/HANDOFF-2026-10-13-scraper-bloqueado.md`.
Es la causa más probable del "estancamiento" y hay que resolverla antes del Cyber (2/11).
No se intenta evadir el bloqueo. Mismo día: Cyber con ofertas arriba y recordatorios `.ics`.

**Actualización (misma tarde):** ML (Agustina, Afiliados) confirmó que **el scrapeo no está permitido** y
que la API abierta para afiliados todavía se está desarrollando. Decisión del dueño: **escaneo PAUSADO**
(`scrape_ml=false` en `bot/config.json`: el bot no pide ninguna página de ML) y **ofertas cargadas a mano**
desde Actions → «Agregar oferta manual» (`bot/tools/oferta_manual.py`, ver `bot/README.md`). **No volver a
scrapear ni armar scrapers locales/proxies.** Pendiente: acceso anticipado a la API y listado oficial.

**Cierre 2026-10-13 (celular):** carga manual en lote lista (campo `lote` en «Agregar oferta manual»).
El dueño preguntó por scrapeo externo/nube: **no, sigue siendo scrapeo** y la sanción cae sobre su
cuenta. Claude no ve ML desde el sandbox: para cargar ofertas necesita link largo, título, precio
actual, precio tachado e imagen que pase el dueño por el chat. El panel de afiliados no muestra
exportación. Detalle y pendientes en el final de `docs/HANDOFF-2026-10-13-scraper-bloqueado.md`.
Trello #31.

## Estado al 2026-10-19 (celular) — leer `docs/PLAN-ACCION-2026-10-19.md`
- Panel ML 7 días al 19/10: 240 clics, 16 pedidos, $237.708 (6/10: 409/62/$1.013.911). La conversión
  cayó de 15 % a 6,7 %; ganancia por pedido estable. Causa principal: bache sin ofertas 6-14/10 y hoy
  ~300 ofertas manuales contra ~280 frescas por día antes. Todo el ingreso es etiqueta `web`.
- Hecho hoy (todo en main, 349 tests con pytest OK): aviso diario de manuales por vencer;
  landings/categorías flacas con «Mientras tanto, las mejores ofertas de hoy»; filtros Smart TV 55+ y
  «Aire Acond»; tildes rotas en carga manual; buscador + rubros en el header del celular
  (`AtajosCelular`, hasta 1280 px); fecha del sitio se refresca con cargas nuevas (antes «hace 6 días»);
  home sin colchones repetidos; menú de escritorio en 1 renglón; resultado de Shorts al log de Actions.
- **YouTube Shorts: causa encontrada** (workflow «YouTube test upload», sube privado): HTTP 401
  `youtubeSignupRequired` = el refresh token se autorizó con una cuenta de Google SIN canal.
  salud_tokens lo da 🟢 porque solo prueba el refresh. Arreglo (solo Raifel, en la PC):
  `python bot/tools/setup_youtube.py` autorizando con elcazadordeofertas.ar@gmail.com; después
  correr «YouTube test upload» para confirmar. El aviso nocturno ya lo explica en castellano.
- Fotos de tarjetas: `lib/imagenml.ts` usa la miniatura cuadrada del CDN (D_Q_NP_…-O, 500 px) en vez
  de la grande (hasta 1200 px): hasta 3,6× menos peso. Verificado con «Probe imágenes ML».
- Etiqueta `extension` del panel = nuestra extensión de Chrome (tarjeta #22), 91 clics / 0 ventas.
- Competidor directo: mejorescompras.com.ar (dice 9.000 productos vía API oficial de ML). Usarlo como
  argumento con Agustina. API nuestra sigue en 403 / catálogo sin precios.
- `pytest` no viene en el sandbox: `pip install pytest` y `python -m pytest -q bot/tests` (corre los 349).
- Prueba visual: `npx next dev` + playwright-core con `/opt/pw-browsers/chromium-1194/chrome-linux/chrome`.
  `next build` completo falla acá por `opengraph-image` (sin red); en Vercel/CI compila. Para cortar el
  dev server NO usar `pkill -f` (mata la shell): matar los PID de `ps | grep [n]ext`.
- Segunda auditoría 19/10 (sección 8 de AUDITORIA-2026-10-19.md): 278 páginas sin errores; buscador arreglado (palabra por palabra + plurales).
- Kit de WhatsApp (12 y 21 hs por Telegram al admin): `elegir_kit_wa` toma las 3 mejores del catálogo (casa, ≥$150k, ≥20 %, mínimo histórico primero, 1 por familia, sin repetir 48 h).
- Domingo 18/10 (Día de la Madre): 16 clics, 1 venta ($735). No hubo falla técnica: links y bot OK.
- Workflows nuevos manuales: «YouTube test upload» (sube privado) y «Probe imágenes ML» (solo CDN).
- Medir el domingo 26/10 contra 240 clics / 16 pedidos / $237.708.
- **Para retomar**: `docs/PROMPT-CONTINUAR-2026-10-20.md`.

## Estado al 2026-10-20 (noche 19→20, leer primero)
- **1.260 ofertas manuales vigentes** (1.228 en la web), cargadas desde /ofertas por categoría en el
  Chrome del dueño con `bot/tools/lote_navegador.py` (permiso de ML a un asistente en su navegador, a
  ritmo humano; nunca desde Actions). Tarea programada diaria ~11:13 que carga y refresca; medición
  semanal los domingos 21:00. Plan por fases: `docs/PLAN-NOCHE-2026-10-19.md`.
- Manuales duran 14 días. Con `scrape_ml=false` TODAS van a la web (`deals_para_sitio`; antes había
  un tope de 300). `deals_bot.yml` tiene `solo_datos` para refrescar la web sin publicar.
- `/precio`: tope 3.000 fichas (1.500 borraba páginas indexadas con cada carga grande).
- Control 20/10 13:00 UTC (sesión del 19/10): 1.260 manuales vigentes (932 cargadas el 20/10), 1.228 en
  la web; corridas del bot y Frontend CI en verde; «YouTube test upload» sigue `youtubeSignupRequired`
  (falta setup_youtube.py en la PC). A20 (orden de la home) en pausa: hay otra sesión trabajando el sitio.
- 20/10 mañana (sesión sesion-1910b): las 25 `/categoria` ya tienen texto propio (gamer, bebés, electro de
  cocina y vehículos en e8be831). Carga dirigida desde la Central de afiliados (buscador «Productos
  seleccionados para vos», mismo extractor con otra clave de localStorage `__cz_acc_r` para no pisar la
  tarea diaria): 52 ofertas, 1.312 vigentes. Aires de hasta 3.000 frigorías habilitados a pedido del
  dueño (en la web: 8 aires, antes 0); `FUERA` de `lote_navegador.py` sigue excluyendo aires en la carga
  diaria. /ofertas trae muy pocos aires/heladeras (1 página); para esos rubros conviene buscar en la Central.
- YouTube: `setup_youtube.py` pide Client ID y Client Secret (los pega el dueño, Claude no escribe
  credenciales); el token actual es de una cuenta sin canal → `youtubeSignupRequired`.
- 20/10 tarde: Facebook 5 posts/día (2+2+1) y Telegram 1 por corrida (c1aa737, verificado en la corrida
  real); celulares ≥ $1.000.000 entran con 10 % OFF si están en su mínimo registrado (77eda74); bloque
  «Cupón de hoy» en /cupones-mercado-libre desde `frontend/data/cupones-del-dia.json` (la tarea diaria lo
  llena leyendo SOLO el grupo de WhatsApp «Ofertas 🌟 MELI»). 1.753 ofertas vigentes.
- **Diagnóstico de la caída (20/10)**: `docs/PLAN-REMONTAR-CLICS-2026-10-20.md`. Los clics web siguen al
  inventario; conversión estable. Paradoja: Vercel/Clarity ven más tráfico que a principios de mes pero
  el panel cuenta menos clics → posible fuente externa que republica nuestros links. Confirmar con la
  tabla diaria panel vs `clic_ml` hasta el 26/10.

## Experimento de etiqueta (en vivo desde el 20/10 noche, c6c7a00)
- Es el «experimento `webcopia`» del plan, pero hecho al revés y con otro nombre: se creó la etiqueta **`sitio`**.
  Los links siguen saliendo con `matt_word=web` en el HTML, `/ofertas-hoy.json` y el JSON-LD; `clics-ml.tsx`
  los cambia a `sitio` justo antes del clic dentro del sitio. Panel desde el 21/10: `sitio` = clics nuestros,
  `web` = links copiados/usados fuera del sitio. **No crear `webcopia`, ya está cubierto.**

## Regla de pestañas del navegador (Raifel, 13/12)
- Cuando termines, cerrá TODAS las pestañas del navegador que abriste (Chrome, Brave o el panel integrado), antes del resumen final. Si quedan abiertas la PC se pone muy lenta. Vale para sesiones y tareas programadas.
