# Extensión "Cazador de Ofertas" (Chrome / Edge)

En la página de un producto de Mercado Libre Argentina muestra un panel con el
historial de precios que registra el bot y el veredicto: **INFLADO / NORMAL /
CAZADO** (mismo criterio que el verificador de la home y el bot: inflado = lo
vimos ≥5% más barato antes).

## Regla que no se toca
La extensión **no** pone, agrega ni reemplaza links de afiliado: los links de
afiliado solo pueden salir del generador de Mercado Libre Afiliados.
No pide permisos de cookies, pestañas ni historial: solo lee
`cazadordeofertas.com.ar/historial.json`.

## Probarla
1. Chrome → `chrome://extensions` → activar *Modo de desarrollador*.
2. *Cargar descomprimida* → elegir esta carpeta `extension/`.
3. Abrir cualquier producto de mercadolibre.com.ar.

## Publicarla (lo hace Raifel)
Chrome Web Store pide una cuenta de desarrollador (pago único USD 5) a nombre
del dueño. El zip se arma con `python extension/empaquetar.py` y todos los
textos de la ficha (descripción, propósito único, justificación de permisos,
privacidad) están listos para copiar en `FICHA-CHROME-WEB-STORE.md`. La
política de privacidad es https://cazadordeofertas.com.ar/privacidad#extension.