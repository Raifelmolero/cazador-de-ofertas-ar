"""Actualiza frontend/data/lo-mas-vendido.json (página /lo-mas-vendido) y deja el registro del día.

Qué hace, en orden:
  1. Lee el JSON actual (y, si se pasa --candidatos, suma productos nuevos con precio ya leído).
  2. Relee el precio de cada producto en su ficha de Mercado Libre, a ritmo humano: pausa al azar de
     20 a 60 s entre fichas y un tope de productos por corrida. Si ML devuelve captcha o bloqueo
     (403/429, página de verificación) la corrida se CORTA ahí, sin insistir: lo que no se leyó queda
     como estaba (la página lo oculta sola a los 7 días).
  3. Descarta lo no disponible (404, pausada, sin stock) y las marcas excluidas (HP, Omen, BGH...).
  4. Recalcula comisión y ganancia por clic con las tasas por categoría del bot (cazador_bot:
     CATEGORY_COMMISSION_WEIGHT y COMISION_PCT_POR_PESO), reordena por ganancia y numera `orden`.
  5. Escribe el JSON y agrega docs/registro-lo-mas-vendido/AAAA-MM-DD.md (qué entró, qué salió, qué cambió).

`comision_pct` y `ganancia_estimada_por_clic` son INTERNOS: el sitio no los copia al HTML ni al JSON-LD.

Uso:
    python bot/tools/actualizar_lo_mas_vendido.py --dry-run --fixture bot/tests/fixtures/lo_mas_vendido_lecturas.json
    python bot/tools/actualizar_lo_mas_vendido.py                      # corrida real (pega a ML)
    python bot/tools/actualizar_lo_mas_vendido.py --candidatos "<ruta>/candidatos-regalos-top.json"

Sale con código distinto de 0 si algo está mal (JSON roto, bloqueo sin ninguna lectura, nada que escribir),
para que la tarea programada falle en voz alta.
"""
from __future__ import annotations

import argparse
import json
import random
import re
import sys
import time
import urllib.error
import urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(REPO / "bot"))
from cazador_bot import COMISION_PCT_POR_PESO, comision_estimada  # noqa: E402
from marcas import marca_excluida  # noqa: E402

JSON_PATH = REPO / "frontend" / "data" / "lo-mas-vendido.json"
REGISTRO_DIR = REPO / "docs" / "registro-lo-mas-vendido"
AR = timezone(timedelta(hours=-3))

MAX_LISTA = 16                 # productos que quedan en la página
MAX_LECTURAS = 16              # fichas que se releen por corrida
PAUSA_MIN_S, PAUSA_MAX_S = 20, 60
# Conversión de referencia de clic a venta (el sitio convierte ~4-7 %). Solo escala: el orden
# depende de precio × comisión, no de este número.
CONVERSION_REF = 0.05
SALTO_SOSPECHOSO = 0.5         # un precio que cambia más que esto no se acepta sin mirarlo
HOSTS_ML = ("mercadolibre.com.ar",)
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"

CAMPOS = ("id", "titulo", "categoria", "precio", "precio_tachado", "cuotas_sin_interes", "comision_pct",
          "ganancia_estimada_por_clic", "url", "imagen", "leido_en", "orden", "nota", "fijar_primero")
OBLIGATORIOS = ("id", "titulo", "categoria", "precio", "url", "leido_en")  # `imagen` es opcional


class Bloqueo(Exception):
    """ML pidió captcha o cortó el acceso: se frena la corrida."""


class NoDisponible(Exception):
    """La publicación no existe, está pausada o sin stock."""


class SinLectura(Exception):
    """La ficha cargó pero no se pudo leer el precio (cambió el formato): se deja el dato anterior."""


# ---------------------------------------------------------------- cálculo ----

# Celulares y notebooks pagan 7 % (panel de afiliados 28/09-22/10, ver cazador_bot.es_equipo_tecno): el título
# de un «Samsung Galaxy S25 Ultra» no dice «celular», así que la categoría de la lista lo corrige.
CATEGORIAS_7_PCT = {"celulares", "notebooks"}


def comision_pct(titulo: str, categoria: str = "") -> float:
    """% de comisión estimado (tasas por categoría del panel de afiliados, ver cazador_bot). Consolas: sin dato
    propio, queda en la tasa base (2,5 %) hasta confirmarla en el panel."""
    base = COMISION_PCT_POR_PESO.get(comision_estimada(titulo), 0.025) * 100
    if categoria.strip().lower() in CATEGORIAS_7_PCT:
        base = max(base, 7.0)
    return round(base, 2)


# Prioridad de destacados (pedido de Raifel 14/12: "los productos correctos en el momento indicado"):
# notebooks, celulares y consolas de ticket alto van SIEMPRE antes que el resto; adornos y baratos no ocupan los
# primeros lugares. puntaje = precio x comision x factor de categoría.
CATEGORIAS_TOP = {"notebooks", "celulares", "consolas"}
FACTOR_CATEGORIA = {"notebooks": 3.0, "celulares": 3.0, "consolas": 3.0}  # el resto: 1.0
TICKET_MINIMO_DESTACADO = 300_000  # por debajo de esto un producto es «barato» y va al final
CATEGORIAS_BAJAS = {"adornos", "decoración", "decoracion", "arbolitos", "inflables", "luces", "cristalería", "cristaleria"}


def es_top(p: dict) -> bool:
    return (p.get("categoria") or "").strip().lower() in CATEGORIAS_TOP and p["precio"] >= TICKET_MINIMO_DESTACADO


def es_bajo(p: dict) -> bool:
    return p["precio"] < TICKET_MINIMO_DESTACADO or (p.get("categoria") or "").strip().lower() in CATEGORIAS_BAJAS


def puntaje(p: dict) -> float:
    factor = FACTOR_CATEGORIA.get((p.get("categoria") or "").strip().lower(), 1.0)
    return p["precio"] * p["comision_pct"] / 100 * factor


def clave_orden(p: dict) -> tuple:
    """Fijados (fijar_primero) -> categorías top de ticket alto -> resto -> baratos/adornos; dentro de cada grupo, por puntaje."""
    grupo = 0 if es_top(p) else (2 if es_bajo(p) else 1)
    return (p.get("fijar_primero") or 99, grupo, -puntaje(p), p["id"])


def ganancia_por_clic(precio: float, pct: float) -> int:
    return int(round(precio * pct / 100 * CONVERSION_REF))


def ahora_ar() -> datetime:
    return datetime.now(AR).replace(microsecond=0)


def limpiar_url(url: str) -> str:
    """Link de la publicación sin etiquetas (la página agrega la suya)."""
    base = url.split("?", 1)[0].split("#", 1)[0]
    return base


def url_ok(url: str) -> bool:
    m = re.match(r"^https://([a-z0-9.-]+)/", url or "")
    return bool(m) and any(m.group(1) == h or m.group(1).endswith("." + h) for h in HOSTS_ML)


# ----------------------------------------------------------------- lectura ----

_RE_LD = re.compile(r'<script[^>]+type="application/ld\+json"[^>]*>(.*?)</script>', re.S | re.I)
_BLOQUEO = re.compile(r"captcha|account-verification|verific[aá] que sos|are you a robot|px-captcha", re.I)


def _productos_ld(html: str) -> list[dict]:
    out: list[dict] = []
    for bloque in _RE_LD.findall(html):
        try:
            dato = json.loads(bloque)
        except ValueError:
            continue
        pila = dato if isinstance(dato, list) else [dato]
        while pila:
            x = pila.pop()
            if isinstance(x, dict):
                if "@graph" in x:
                    pila.extend(x["@graph"])
                if str(x.get("@type", "")).lower() == "product":
                    out.append(x)
    return out


_RE_TAGS = re.compile(r"<[^>]+>")
# Precio anterior (tachado) del cuadro de precio de la ficha: ML lo marca con aria-label «Antes: 1889999 pesos».
_RE_ANTES = re.compile(r'aria-label="(?:Antes|Precio anterior):\s*\$?\s*([\d.]+)(?:,\d+)?\s*pesos', re.I)
# Cuotas al mismo precio del cuadro de precio («Mismo precio en 12 cuotas de $...»). Solo esa frase: los avisos
# generales de medios de pago («hasta 12 cuotas sin interés con tal tarjeta») NO cuentan.
_RE_CUOTAS = re.compile(r"mismo precio en\s+(\d{1,2})\s+cuotas", re.I)


def _imagen_ld(producto: dict) -> str | None:
    """Primera foto https de mlstatic.com del JSON-LD Product (string o lista)."""
    img = producto.get("image")
    candidatos = img if isinstance(img, list) else [img]
    for c in candidatos:
        if isinstance(c, dict):
            c = c.get("url") or c.get("contentUrl")
        if isinstance(c, str) and re.match(r"^https://([a-z0-9-]+\.)*mlstatic\.com/", c):
            return c
    return None


def _tachado_html(html: str, precio: int) -> int | None:
    """Precio anterior del cuadro de precio, solo si es mayor que el actual y menor que el triple (si no, es otra cosa)."""
    for m in _RE_ANTES.finditer(html):
        try:
            antes = int(m.group(1).replace(".", ""))
        except ValueError:
            continue
        if precio < antes < precio * 3:
            return antes
    return None


def _cuotas_html(html: str) -> int | None:
    """N de «Mismo precio en N cuotas» (2 a 24), leído en el texto de la ficha sin etiquetas."""
    texto = re.sub(r"\s+", " ", _RE_TAGS.sub(" ", html))
    m = _RE_CUOTAS.search(texto)
    if m and 2 <= int(m.group(1)) <= 24:
        return int(m.group(1))
    return None


def parsear_ficha(html: str) -> dict:
    """{'precio', 'disponible', 'precio_tachado', 'imagen', 'cuotas_sin_interes'} de la ficha.

    Precio, disponibilidad y foto salen del JSON-LD Product. El precio tachado y las cuotas al mismo precio no están
    en el JSON-LD: se leen del cuadro de precio del HTML y, si no aparecen, quedan en None (la página no los muestra)."""
    if _BLOQUEO.search(html[:20000]) and not _productos_ld(html):
        raise Bloqueo("la página pide verificación (captcha)")
    productos = _productos_ld(html)
    if not productos:
        raise SinLectura("la ficha no trae datos de producto")
    p = productos[0]
    ofertas = p.get("offers") or {}
    if isinstance(ofertas, list):
        ofertas = ofertas[0] if ofertas else {}
    try:
        precio = float(ofertas.get("price"))
    except (TypeError, ValueError):
        raise SinLectura("la ficha no trae precio") from None
    if precio <= 0:
        raise SinLectura("precio no válido")
    disp = str(ofertas.get("availability", "")).lower()
    disponible = not any(k in disp for k in ("outofstock", "soldout", "discontinued"))
    precio_int = int(round(precio))
    return {
        "precio": precio_int,
        "disponible": disponible,
        "precio_tachado": _tachado_html(html, precio_int),
        "imagen": _imagen_ld(p),
        "cuotas_sin_interes": _cuotas_html(html),
    }


def leer_ficha_ml(url: str, timeout: int = 25) -> dict:
    """Pide la ficha como lo haría un navegador (un pedido, sin reintentos) y la parsea."""
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "es-AR,es;q=0.9", "Accept": "text/html"})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:  # noqa: S310 - URL validada por url_ok
            final = r.geturl()
            if re.search(r"account-verification|captcha", final, re.I):
                raise Bloqueo("ML redirigió a una verificación")
            html = r.read().decode("utf-8", "replace")
    except urllib.error.HTTPError as e:
        if e.code in (403, 429):
            raise Bloqueo(f"ML respondió {e.code}") from None
        if e.code in (404, 410):
            raise NoDisponible(f"la publicación devolvió {e.code}") from None
        raise SinLectura(f"HTTP {e.code}") from None
    except (urllib.error.URLError, TimeoutError, OSError) as e:
        raise SinLectura(f"sin respuesta: {e}") from None
    return parsear_ficha(html)


def lector_fixture(ruta: Path):
    """Lecturas locales {id: {precio, disponible?, precio_tachado?, error?}} para probar sin pegarle a ML."""
    datos = json.loads(Path(ruta).read_text(encoding="utf-8"))

    def leer(prod: dict) -> dict:
        d = datos.get(prod["id"])
        if d is None:
            raise SinLectura("sin lectura en el fixture")
        if d.get("error") == "bloqueo":
            raise Bloqueo("bloqueo simulado")
        if d.get("error") == "no_disponible" or d.get("disponible") is False:
            raise NoDisponible("no disponible (fixture)")
        return {"precio": int(d["precio"]), "disponible": True, "precio_tachado": d.get("precio_tachado"),
                "imagen": d.get("imagen"), "cuotas_sin_interes": d.get("cuotas_sin_interes")}

    return leer


# ------------------------------------------------------------------ proceso ----

def _normalizar(p: dict) -> dict:
    """Solo los campos del esquema, con comisión y ganancia recalculadas."""
    out = {k: p[k] for k in CAMPOS if k in p and p[k] is not None}
    out["url"] = limpiar_url(out["url"])
    out["comision_pct"] = comision_pct(out["titulo"], out.get("categoria", ""))
    out["ganancia_estimada_por_clic"] = ganancia_por_clic(out["precio"], out["comision_pct"])
    return out


def validar_producto(p: dict) -> str | None:
    """Motivo por el que NO puede entrar a la lista, o None."""
    for k in OBLIGATORIOS:
        if p.get(k) in (None, ""):
            return f"falta {k}"
    if not isinstance(p["precio"], (int, float)) or p["precio"] <= 0:
        return "precio no válido"
    if marca_excluida(p["titulo"]):
        return "marca excluida"
    if not url_ok(p["url"]):
        return "link que no es de mercadolibre.com.ar"
    return None


def actualizar(actual: list[dict], candidatos: list[dict], leer, ahora: datetime, pausar=None,
               max_lecturas: int = MAX_LECTURAS, max_lista: int = MAX_LISTA) -> dict:
    """Devuelve {'productos': [...], 'cambios': [...], 'salieron': [...], 'entraron': [...], 'bloqueo': str|None}."""
    pausar = pausar or (lambda: None)
    cambios: list[str] = []
    salieron: list[tuple[dict, str]] = []
    entraron: list[dict] = []
    bloqueo: str | None = None
    iso = ahora.isoformat()

    lista: list[dict] = []
    for p in actual:
        motivo = validar_producto(p)
        if motivo:
            salieron.append((p, motivo))
        else:
            lista.append(dict(p))
    ya = {p["id"] for p in lista}
    for c in candidatos:
        motivo = validar_producto(c)
        if c.get("id") in ya:
            continue
        if motivo:
            salieron.append((c, f"candidato descartado: {motivo}"))
        else:
            lista.append(dict(c))
            entraron.append(c)
            ya.add(c["id"])

    # Releer: primero las lecturas más viejas, hasta el tope.
    por_antiguedad = sorted(range(len(lista)), key=lambda i: lista[i]["leido_en"])
    leidos = 0
    quitar: set[int] = set()
    for i in por_antiguedad:
        if leidos >= max_lecturas:
            break
        p = lista[i]
        if leidos:
            pausar()
        leidos += 1
        try:
            lec = leer(p)
        except Bloqueo as e:
            bloqueo = str(e)
            cambios.append(f"CORTE: {e}; se dejó de leer ({leidos - 1} fichas leídas, el resto queda como estaba)")
            break
        except NoDisponible as e:
            quitar.add(i)
            salieron.append((p, f"no disponible ({e})"))
            continue
        except SinLectura as e:
            cambios.append(f"{p['id']}: no se pudo leer ({e}); queda el precio anterior")
            continue
        if not lec.get("disponible", True):
            quitar.add(i)
            salieron.append((p, "sin stock / no disponible"))
            continue
        nuevo = lec["precio"]
        viejo = p["precio"]
        if viejo and abs(nuevo - viejo) / viejo > SALTO_SOSPECHOSO:
            cambios.append(f"{p['id']}: el precio pasó de {viejo} a {nuevo} (más de {int(SALTO_SOSPECHOSO*100)} %): NO se aceptó, revisar a mano")
            continue
        if nuevo != viejo:
            cambios.append(f"{p['id']}: precio {viejo} → {nuevo}")
        p["precio"] = nuevo
        if lec.get("precio_tachado") and lec["precio_tachado"] > nuevo:
            p["precio_tachado"] = lec["precio_tachado"]
        else:
            p.pop("precio_tachado", None)
        # Cuotas al mismo precio: van atadas a esta lectura, como el tachado (si no se leyeron, no se muestran).
        if lec.get("cuotas_sin_interes"):
            p["cuotas_sin_interes"] = lec["cuotas_sin_interes"]
        else:
            p.pop("cuotas_sin_interes", None)
        # La foto no cambia con el precio: si la ficha trae una, se actualiza; si no, queda la que había.
        if lec.get("imagen"):
            if lec["imagen"] != p.get("imagen"):
                cambios.append(f"{p['id']}: foto {'nueva' if not p.get('imagen') else 'actualizada'}")
            p["imagen"] = lec["imagen"]
        p["leido_en"] = iso

    lista = [_normalizar(p) for i, p in enumerate(lista) if i not in quitar]
    # `fijar_primero` (interno, número 1, 2...; pedido de Raifel 14/12: Switch 2 primero) va antes que el orden por ganancia.
    lista.sort(key=clave_orden)
    for p in lista[max_lista:]:
        salieron.append((p, f"fuera del tope de {max_lista}"))
    lista = lista[:max_lista]
    for n, p in enumerate(lista, 1):
        p["orden"] = n
    return {"productos": lista, "cambios": cambios, "salieron": salieron, "entraron": entraron, "bloqueo": bloqueo}


def _pesos(n: int) -> str:
    return "$" + f"{int(n):,}".replace(",", ".")


def armar_registro(res: dict, ahora: datetime, dry: bool) -> str:
    lineas = [f"## Corrida {ahora:%H:%M}{' (dry-run: no se escribió nada)' if dry else ''}", ""]
    lineas += ["| # | Producto | Precio | Comisión % | Categoría | Ganancia por clic | Leído |", "|---|---|---|---|---|---|---|"]
    for p in res["productos"]:
        lineas.append(f"| {p['orden']} | {p['titulo'][:70]} ({p['id']}) | {_pesos(p['precio'])} | {p['comision_pct']} | {p['categoria']} | {_pesos(p['ganancia_estimada_por_clic'])} | {p['leido_en']} |")
    lineas += ["", f"**En la web:** {len(res['productos'])} productos."]
    if res["entraron"]:
        lineas.append("**Entraron:** " + ", ".join(p["id"] for p in res["entraron"]))
    if res["salieron"]:
        lineas.append("**Se sacaron:**")
        lineas += [f"- {p.get('id', '?')} {str(p.get('titulo', ''))[:60]}: {m}" for p, m in res["salieron"]]
    if res["cambios"]:
        lineas.append("**Cambios y avisos:**")
        lineas += [f"- {c}" for c in res["cambios"]]
    lineas.append("")
    return "\n".join(lineas)


def escribir(res: dict, ahora: datetime, json_path: Path, registro_dir: Path) -> Path:
    doc = json.loads(json_path.read_text(encoding="utf-8")) if json_path.exists() else {}
    doc["actualizado"] = ahora.isoformat()
    doc["productos"] = [{k: p[k] for k in CAMPOS if k in p} for p in res["productos"]]
    json_path.write_text(json.dumps(doc, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    registro_dir.mkdir(parents=True, exist_ok=True)
    reg = registro_dir / f"{ahora:%Y-%m-%d}.md"
    cab = f"# Lo más vendido: registro del {ahora:%d/%m/%Y}\n\n" if not reg.exists() else ""
    previo = reg.read_text(encoding="utf-8") if reg.exists() else ""
    reg.write_text(previo + cab + armar_registro(res, ahora, False) + "\n", encoding="utf-8")
    return reg


def _desde_candidato(d: dict) -> dict:
    """Acepta el esquema del JSON de candidatos (id_mla, precio_hoy, «AAAA-MM-DD HH:MM», hora argentina) y el propio."""
    c = dict(d)
    if "id_mla" in c:
        c["id"] = c.pop("id_mla")
    if "precio_hoy" in c:
        c["precio"] = c.pop("precio_hoy")
    le = str(c.get("leido_en", ""))
    m = re.match(r"^(\d{4}-\d{2}-\d{2})[ T](\d{2}:\d{2})$", le)
    if m:
        c["leido_en"] = f"{m.group(1)}T{m.group(2)}:00-03:00"
    cat = str(c.get("categoria", "")).split("/")[0].strip()
    c["categoria"] = cat[:1].upper() + cat[1:]
    if not c.get("precio_tachado") or "no citar" in str(c.get("nota", "")).lower():
        c.pop("precio_tachado", None)
    return {k: c[k] for k in CAMPOS if k in c}


def cargar_candidatos(ruta: str | None) -> list[dict]:
    if not ruta:
        return []
    datos = json.loads(Path(ruta).read_text(encoding="utf-8"))
    if isinstance(datos, dict):
        datos = datos.get("productos") or datos.get("candidatos") or []
    return [_desde_candidato(d) for d in datos if isinstance(d, dict)]


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--dry-run", action="store_true", help="calcula y muestra, sin escribir el JSON ni el registro")
    ap.add_argument("--fixture", "--lecturas", dest="fixture", help="JSON local de lecturas {id: {precio, ...}} (por ejemplo leídas en el navegador con sesión): no se le pega a ML")
    ap.add_argument("--candidatos", help="JSON con productos nuevos (precio ya leído) para sumar")
    ap.add_argument("--json", default=str(JSON_PATH))
    ap.add_argument("--registro-dir", default=str(REGISTRO_DIR))
    ap.add_argument("--max-lecturas", type=int, default=MAX_LECTURAS)
    args = ap.parse_args(argv)
    for flujo in (sys.stdout, sys.stderr):
        if hasattr(flujo, "reconfigure"):
            flujo.reconfigure(encoding="utf-8", errors="replace")  # consolas de Windows en cp1252

    json_path = Path(args.json)
    try:
        doc = json.loads(json_path.read_text(encoding="utf-8"))
        actual = doc["productos"]
    except (OSError, ValueError, KeyError) as e:
        print(f"ERROR: no se pudo leer {json_path}: {e}", file=sys.stderr)
        return 2

    if args.fixture:
        leer, pausar = lector_fixture(Path(args.fixture)), None
    else:
        leer = lambda p: leer_ficha_ml(p["url"])  # noqa: E731
        pausar = lambda: time.sleep(random.uniform(PAUSA_MIN_S, PAUSA_MAX_S))  # noqa: E731

    ahora = ahora_ar()
    res = actualizar(actual, cargar_candidatos(args.candidatos), leer, ahora, pausar, max_lecturas=args.max_lecturas)
    print(armar_registro(res, ahora, args.dry_run))

    if not res["productos"]:
        print("ERROR: no quedó ningún producto; no se escribe nada.", file=sys.stderr)
        return 3
    if res["bloqueo"] and not any(p["leido_en"] == ahora.isoformat() for p in res["productos"]):
        print(f"ERROR: ML bloqueó la lectura ({res['bloqueo']}) y no se leyó ninguna ficha: no se escribe nada.", file=sys.stderr)
        return 4
    if args.dry_run:
        return 0
    reg = escribir(res, ahora, json_path, Path(args.registro_dir))
    print(f"OK: {json_path} y {reg}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
