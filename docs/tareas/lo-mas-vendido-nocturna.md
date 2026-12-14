# Tarea nocturna: actualizar «Lo más vendido» (prompt)

NO está creada como tarea programada: la crea el orquestador tras el OK de Raifel.

## Prompt

Sos el actualizador nocturno de /lo-mas-vendido (Cazador de Ofertas AR). Trabajá en un checkout limpio de `main` (`git pull --ff-only`). No hagas merges de PRs, no dispares workflows de deploy y no uses commits que empiecen con `deploy:`.

1. Leé `docs/registro-lo-mas-vendido/` (última corrida) y `frontend/data/lo-mas-vendido.json`.
2. Mercado Libre bloquea las lecturas HTTP simples (redirige a verificación de cuenta). Por eso leé los precios de cada ficha con el navegador (Chrome con la sesión de Raifel ya abierta, sin iniciar sesión vos ni resolver captchas) y guardá las lecturas en un JSON `{"MLA...": {"precio": 123, "precio_tachado": null, "disponible": true, "leido_en": "AAAA-MM-DDTHH:MM:SS-03:00"}}`. Ritmo humano: 20 a 60 s de pausa al azar entre fichas, tope 12 fichas por corrida. Si aparece un captcha o una verificación, cortá sin insistir y seguí con lo leído.
3. Corré primero en seco: `python bot/tools/actualizar_lo_mas_vendido.py --dry-run --lecturas <lecturas.json>` y revisá lo que cambiaría (qué entra, qué sale, orden).
4. Corrida real: `python bot/tools/actualizar_lo_mas_vendido.py --lecturas <lecturas.json>`. Reordena así (pedido de Raifel 14/12): primero los `fijar_primero`; luego notebooks, celulares y consolas de ticket >= $300.000 (siempre antes que el resto); luego el resto; al final adornos/decoración y todo lo menor a $300.000. Dentro de cada grupo ordena por puntaje = precio × comisión × factor de categoría (factor 3 para notebooks/celulares/consolas, 1 para el resto). Adornos y baratos nunca ocupan los primeros lugares ni los destacados; descarta no disponibles y marcas excluidas (HP, Hewlett, Omen, Victus, Omnibook, BGH, Vivobook, Likon), escribe `frontend/data/lo-mas-vendido.json` y agrega `docs/registro-lo-mas-vendido/AAAA-MM-DD.md`.
5. Verificá: `python -m pytest bot/tests/test_lo_mas_vendido_1414.py -q` debe pasar.
6. Commit con mensaje que EMPIECE con `datos:` (ej. `datos: lo más vendido AAAA-MM-DD`), solo con esos dos archivos (`git add frontend/data/lo-mas-vendido.json docs/registro-lo-mas-vendido/`), y `git push origin main`. Esos commits no disparan build de Vercel; la página toma el JSON de main sola (revalida cada hora).
7. Si algo falla (script con código distinto de 0, tests rojos, lista vacía, push rechazado, bloqueo sin ninguna lectura), NO dejes cambios a medias: `git checkout -- frontend/data docs/registro-lo-mas-vendido`, y terminá con un mensaje claro «FALLÓ: <paso> — <error>» y salida distinta de 0 para que se vea en rojo. Nunca inventes precios ni fechas: un producto sin lectura reciente se queda como estaba (la página oculta solo los de más de 7 días).
