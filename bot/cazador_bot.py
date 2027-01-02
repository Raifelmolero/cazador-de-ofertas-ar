"""
Cazador de Ofertas AR — bot de canal de Telegram con afiliados de Mercado Libre.

Corre en GitHub Actions (cron). Sin dependencias externas: solo stdlib.

Flujo:
  1. Descarga las páginas de https://www.mercadolibre.com.ar/ofertas
  2. Parsea las tarjetas de producto (título, precios, % OFF, imagen, link)
  3. Filtra por descuento/precio mínimo y descarta lo ya publicado
  4. Inyecta el ID de afiliado (matt_tool) en cada link
  5. Publica las mejores ofertas en el canal de Telegram con botón de compra
  6. Una vez por día manda al chat privado del admin el "kit IG" listo para pegar

Env vars:
  TELEGRAM_BOT_TOKEN  (secreto, requerido para publicar)
  ML_AFFILIATE_ID     (secreto; si falta, los links salen sin tracking)
  IG_USER_ID          (secreto; ID numérico de la cuenta de Instagram)
  IG_ACCESS_TOKEN     (secreto; token de Instagram API with Instagram Login)
  THREADS_USER_ID     (secreto; ID numérico de la cuenta de Threads)
  THREADS_ACCESS_TOKEN (secreto; token de la Threads API)
  FB_PAGE_ID          (secreto; ID numérico de la página de Facebook)
  FB_PAGE_ACCESS_TOKEN (secreto; token de página de la Facebook Graph API)
  DRY_RUN=1           (imprime en vez de publicar)
  FORCE_IG_KIT=1      (fuerza la publicación/kit de IG sin importar la hora)
  WHATSAPP_CHANNEL_URL (opcional; pisa el link del canal de WhatsApp)
"""

import json
import os
import random
import re
import ssl
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import date, datetime, timedelta, timezone
from html import unescape
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(BASE_DIR))
import ml_api  # noqa: E402
from marcas import chequear_publicable, marca_excluida, sin_marcas_excluidas  # noqa: E402,F401

MIN_API_CON_DESCUENTO = 20  # ofertas con descuento real para aceptar la fuente API
CONFIG_PATH = BASE_DIR / "config.json"
STATE_PATH = BASE_DIR / "state" / "posted_ids.json"
POSTS_LOG_PATH = BASE_DIR / "state" / "posts_log.jsonl"

UA = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/126.0 Safari/537.36"
)

OFERTAS_URL = "https://www.mercadolibre.com.ar/ofertas?page={page}"
# Ofertas relámpago: tienen cuenta regresiva (urgencia real, la pone ML) y el
# listado está lleno de ticket alto (celulares, TV, aires).
RELAMPAGO_URL = (
    "https://www.mercadolibre.com.ar/ofertas"
    "?container_id=MLA779357-1&promotion_type=lightning&page={page}"
)

# Palanca nº1 del plan maestro (#00): /ofertas general casi no trae ticket
# alto (gastronomía, embalaje, herramientas aparecen 1 cada varios días). La
# misma página filtrada por categoría sí los trae, y no pasa por el filtro de
# "tráfico sospechoso" que ML aplica al buscador (listado.mercadolibre...).
# Categorías = las de comisión alta de CATEGORY_COMMISSION_WEIGHT.
OFERTAS_CATEGORIA_URL = "https://www.mercadolibre.com.ar/ofertas?category={cat}&page={page}"
CATEGORIAS_TICKET_ALTO = {
    "MLA407134": "Herramientas",
    "MLA1499": "Industrias y Oficinas",  # gastronomía, embalaje
    "MLA5726": "Electrodomésticos y Aires Ac.",
    "MLA1574": "Hogar, Muebles y Jardín",  # colchones
    "MLA1000": "Electrónica, Audio y Video",  # TV
    "MLA5725": "Accesorios para Vehículos",
    # Regalos (perfumes, secadores, planchitas): comisión baja, pero es lo que
    # más se busca en Día de la Madre/Navidad y alimenta /mejores/regalos-*.
    "MLA1246": "Belleza y Cuidado Personal",
    # Panel 24-30/09: celular gama alta ($162k de comisión), monitor y silla
    # gamer salieron de la web; sin estas categorías el catálogo no los trae
    # y /mejores/mejores-celulares-gama-alta y -sillas-gamer quedan vacías.
    "MLA1051": "Celulares y Teléfonos",
    "MLA1648": "Computación",  # notebooks, monitores, accesorios PC gaming
}

# Días que se conserva la media (placas, stories, reels) antes de borrarla.
MEDIA_RETENTION_DAYS = 14


# ---------------------------------------------------------------- utilidades

def load_config() -> dict:
    with open(CONFIG_PATH, encoding="utf-8") as f:
        return json.load(f)


def load_state() -> dict:
    try:
        with open(STATE_PATH, encoding="utf-8") as f:
            return json.load(f)
    except (FileNotFoundError, json.JSONDecodeError):
        return {"posted_ids": []}


def save_state(state: dict) -> None:
    STATE_PATH.parent.mkdir(parents=True, exist_ok=True)
    state["posted_ids"] = state["posted_ids"][-600:]
    if "exclusive_ids" in state:
        state["exclusive_ids"] = state["exclusive_ids"][-300:]
    state["updated_at"] = datetime.now(timezone.utc).isoformat(timespec="seconds")
    with open(STATE_PATH, "w", encoding="utf-8") as f:
        json.dump(state, f, ensure_ascii=False, indent=1)


def title_key(title: str) -> str:
    """Clave para detectar la misma publicación subida con otro ID (vendedores
    que republican el mismo producto): título normalizado, primeras 45 letras."""
    return re.sub(r"[^a-z0-9]+", " ", title.lower()).strip()[:45]


def recent_title_keys(days: int = 14, path: Path | None = None) -> set[str]:
    """Títulos ya publicados en los últimos `days` días (por el log de posts)."""
    path = path or POSTS_LOG_PATH
    keys: set[str] = set()
    if not path.exists():
        return keys
    limite = datetime.now(timezone.utc) - timedelta(days=days)
    for line in path.read_text(encoding="utf-8").splitlines():
        try:
            e = json.loads(line)
            if e.get("title") and datetime.fromisoformat(e["ts"]) >= limite:
                keys.add(title_key(e["title"]))
        except (ValueError, KeyError):
            continue
    return keys


def log_post(deal: dict, channel: str) -> None:
    """Registra una publicación en el log semanal (jsonl, un evento por línea)."""
    entry = {
        "ts": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "ch": channel,
        "id": deal["id"],
        "title": deal["title"][:80],
        "discount": deal["discount"],
        "price": deal["price_cur"],
        "low": bool(deal.get("hist_low")),
        "excl": bool(deal.get("canal_exclusiva")),
    }
    if deal.get("_reel_version") and channel.startswith("reel"):
        entry["v"] = deal["_reel_version"]
    POSTS_LOG_PATH.parent.mkdir(parents=True, exist_ok=True)
    with open(POSTS_LOG_PATH, "a", encoding="utf-8") as f:
        f.write(json.dumps(entry, ensure_ascii=False) + "\n")


def log_text_post(channel: str, texto: str) -> None:
    """Registra un post de texto manual (texto_post.py) en el mismo log. No es
    una oferta de ML: id "texto-<ts>" y sin precio, así el reporte lo cuenta
    por canal pero no lo mezcla con las ofertas únicas."""
    ts = datetime.now(timezone.utc).isoformat(timespec="seconds")
    entry = {
        "ts": ts, "ch": channel, "id": f"texto-{ts}", "title": texto.strip()[:80],
        "discount": 0, "price": 0, "low": False, "excl": False,
    }
    POSTS_LOG_PATH.parent.mkdir(parents=True, exist_ok=True)
    with open(POSTS_LOG_PATH, "a", encoding="utf-8") as f:
        f.write(json.dumps(entry, ensure_ascii=False) + "\n")


def log_shorts(deal: dict, extra: list[str]) -> None:
    """Registra el YouTube Short como canal aparte ("youtube") solo si la subida
    salió bien (no en dry run ni si falló): el reel de IG ya tiene su entrada."""
    if any(line.startswith("▶️ YouTube Short:") for line in extra):
        log_post(deal, "youtube")


SCAN_LOG_PATH = BASE_DIR / "state" / "scan_log.jsonl"


def log_scan(scanned: int, minimos: int, infladas: int) -> None:
    """Registra el resumen de cada corrida (alimenta el reporte semanal)."""
    entry = {
        "ts": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "scanned": scanned,
        "minimos": minimos,
        "infladas": infladas,
    }
    SCAN_LOG_PATH.parent.mkdir(parents=True, exist_ok=True)
    with open(SCAN_LOG_PATH, "a", encoding="utf-8") as f:
        f.write(json.dumps(entry, ensure_ascii=False) + "\n")


def http_get(url: str, timeout: int = 30) -> bytes:
    req = urllib.request.Request(
        url, headers={"User-Agent": UA, "Accept-Language": "es-AR,es;q=0.9"}
    )
    ctx = ssl.create_default_context()
    with urllib.request.urlopen(req, timeout=timeout, context=ctx) as resp:
        return resp.read()


def parse_price(fraction: str) -> int:
    return int(fraction.replace(".", ""))


def fmt_price(n: int) -> str:
    return f"${n:,.0f}".replace(",", ".")


# ---------------------------------------------------------------- scraping

SCRAPE_BLOCKED = False
BLOCK_MARKERS = ("negative_traffic", "account-verification")
ALERT_STATE_PATH = BASE_DIR / "state" / "scraper_alert.json"
ALERT_COOLDOWN_H = 12


def is_blocked_html(html: str) -> bool:
    """True si ML devolvió la pantalla anti-bot en vez del listado."""
    return any(m in html for m in BLOCK_MARKERS)


def should_send_scrape_alert(path: Path = ALERT_STATE_PATH, now: datetime | None = None,
                             cooldown_h: int = ALERT_COOLDOWN_H) -> bool:
    """Anti-spam: True si pasaron >= cooldown_h desde la última alerta; la registra."""
    now = now or datetime.now(timezone.utc)
    try:
        last = datetime.fromisoformat(json.loads(path.read_text(encoding="utf-8"))["last_alert"])
        if now - last < timedelta(hours=cooldown_h):
            return False
    except Exception:  # noqa: BLE001 — sin estado o ilegible: alertar
        pass
    try:
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(json.dumps({"last_alert": now.isoformat(timespec="seconds")}), encoding="utf-8")
    except OSError as e:
        print(f"[warn] no se pudo guardar estado de alerta: {e}")
    return True


def scrape_alert_text(blocked: bool, n: int) -> str:
    if blocked:
        return ("🚫 Cazador: Mercado Libre bloquea al bot (pantalla anti-bot / negative_traffic). "
                f"Ofertas parseadas: {n}. No se publica nada hasta resolverlo. "
                "Solución: cargar ML_CLIENT_ID y ML_CLIENT_SECRET (API oficial).")
    return (f"⚠️ Cazador: el scraper trajo {n} ofertas (menos de 5). "
            "Revisar si ML cambió el HTML.")


SCRAPED_SNAPSHOT_PATH = BASE_DIR / "state" / "scraped_local.json"
SNAPSHOT_MAX_HORAS = 14   # entre corridas manuales en la PC del dueño
SNAPSHOT_MIN_DEALS = 20


def load_scraped_snapshot(path: Path | None = None, ahora: datetime | None = None) -> list[dict]:
    """Ofertas que bajó bot/tools/scraper_local.py desde la PC del dueño.
    Solo si son recientes y suficientes; si no, lista vacía (sin efectos)."""
    path = path or SCRAPED_SNAPSHOT_PATH
    ahora = ahora or datetime.now(timezone.utc)
    try:
        d = json.loads(path.read_text(encoding="utf-8"))
        ts = datetime.fromisoformat(d["scraped_at"])
        if ts.tzinfo is None:
            ts = ts.replace(tzinfo=timezone.utc)
        deals = [x for x in d.get("deals", []) if isinstance(x, dict) and x.get("id")]
    except Exception:  # noqa: BLE001 — sin archivo o ilegible
        return []
    if ahora - ts > timedelta(hours=SNAPSHOT_MAX_HORAS) or len(deals) < SNAPSHOT_MIN_DEALS:
        return []
    return deals


MANUAL_PATH = BASE_DIR / "state" / "ofertas_manuales.json"
MANUAL_PISO = int(os.getenv("MANUAL_PISO", "1000"))  # por debajo: alerta (el 8/10 el sitio cayó de 1.500 a 45 ofertas y bajaron clics y ventas)
MANUAL_MAX_DIAS = 14  # una oferta cargada a mano deja de usarse a los 14 días (el precio envejece;
                      # la tarjeta muestra «precio visto el …» y la carga diaria refresca las que cambian)


def load_manual_deals(path: Path | None = None, hoy: date | None = None) -> list[dict]:
    """Ofertas que el dueño carga a mano (workflow «Agregar oferta manual»).
    Es la fuente cuando el escaneo de ML está pausado (scrape_ml=false en
    config.json) y también se suma a las escaneadas. Las vencidas se ignoran."""
    path = path or MANUAL_PATH
    hoy = hoy or datetime.now(timezone.utc).date()
    try:
        items = json.loads(path.read_text(encoding="utf-8")).get("items", [])
    except Exception:  # noqa: BLE001 — sin archivo o ilegible: no hay manuales
        return []
    out = []
    for it in items:
        try:
            edad = (hoy - date.fromisoformat(it["agregada"])).days
            if edad > MANUAL_MAX_DIAS or not it.get("id") or it["price_cur"] >= it["price_prev"]:
                continue
            out.append({
                "relampago": False,
                "id": it["id"],
                "title": it["title"],
                "url": it["url"],
                "price_prev": int(it["price_prev"]),
                "price_cur": int(it["price_cur"]),
                "discount": int(it["discount"]),
                "img": it.get("img"),
                "cuotas": it.get("cuotas"),
                "manual": True,
                "agregada": it["agregada"],
            })
        except (KeyError, ValueError, TypeError):
            continue
    return out


def aviso_reponer_manuales(path: Path | None = None, hoy: date | None = None,
                           minimo: int | None = None) -> str | None:
    """Texto de aviso al admin si las manuales vigentes se están por acabar:
    quedan menos de `minimo`, o en 2 días vencen tantas que se baja de ese
    piso. None si está todo bien."""
    minimo = MANUAL_PISO if minimo is None else minimo
    hoy = hoy or datetime.now(timezone.utc).date()
    vigentes = load_manual_deals(path, hoy)
    en_2_dias = load_manual_deals(path, hoy + timedelta(days=2))
    if len(vigentes) >= minimo and len(en_2_dias) >= minimo:
        return None
    return (f"⏳ Ofertas manuales: hoy hay {len(vigentes)} vigentes y en 2 días "
            f"quedan {len(en_2_dias)} (cada una dura {MANUAL_MAX_DIAS} días). "
            f"Piso de seguridad: {minimo}. Cargá una tanda nueva (Actions → «Agregar oferta manual», "
            "campo lote) o pasáselas a Claude por el chat.")


def fetch_deals(pages: int = 3, relampago_pages: int = 0, categoria_pages: int = 0,
                scrape: bool = True) -> list[dict]:
    """Baja y parsea las páginas de ofertas (y las de ofertas relámpago y las
    de categorías de ticket alto). Con scrape=False NO se hace ningún pedido a
    ML (Mercado Libre confirmó el 13/10/2026 que el scrapeo no está permitido):
    solo se devuelven las ofertas cargadas a mano."""
    if not scrape:
        print("[info] escaneo de ML PAUSADO (scrape_ml=false): solo ofertas cargadas a mano")
        return load_manual_deals()
    deals, seen = [], set()
    urls = [(OFERTAS_URL, OFERTAS_URL.format(page=p), p) for p in range(1, pages + 1)]
    urls += [(RELAMPAGO_URL, RELAMPAGO_URL.format(page=p), p) for p in range(1, relampago_pages + 1)]
    urls += [
        (OFERTAS_CATEGORIA_URL, OFERTAS_CATEGORIA_URL.format(cat=cat, page=p), f"{nombre} {p}")
        for cat, nombre in CATEGORIAS_TICKET_ALTO.items()
        for p in range(1, categoria_pages + 1)
    ]
    global SCRAPE_BLOCKED
    SCRAPE_BLOCKED = False
    for base, url, page in urls:
        try:
            html = http_get(url).decode("utf-8", "replace")
        except Exception as e:  # noqa: BLE001 — red hostil, seguimos con lo que haya
            print(f"[warn] página {page} falló: {e}")
            continue
        if is_blocked_html(html):
            SCRAPE_BLOCKED = True
            print(f"[warn] página {page}: ML devolvió la pantalla anti-bot (login/verificación)")
        page_deals = parse_cards(html)
        for d in page_deals:
            if base is RELAMPAGO_URL:
                d["relampago"] = True
            if d["id"] not in seen:
                seen.add(d["id"])
                deals.append(d)
        print(f"[info] página {page}: {len(page_deals)} tarjetas válidas")
        time.sleep(random.uniform(1.5, 3.0))
    if not deals:
        deals = load_scraped_snapshot()
        if deals:
            print(f"[info] scraping directo sin ofertas: uso el snapshot local ({len(deals)} ofertas)")
    if not deals and ml_api.has_credentials():
        print("[info] scraping sin ofertas: probando API oficial de ML")
        deals = ml_api.fetch_deals_api()
        # Guarda: sin descuento real y volumen suficiente la API no sirve de
        # fuente y NO debe pisar los datos del sitio con un puñado de productos.
        con_desc = [d for d in deals if (d.get("discount") or 0) > 0]
        if len(con_desc) < MIN_API_CON_DESCUENTO:
            print(f"[warn] API de ML: {len(con_desc)} ofertas con descuento real "
                  f"(mínimo {MIN_API_CON_DESCUENTO}); descarto la fuente API para no pisar el sitio")
            deals = []
    ids = {d["id"] for d in deals}
    deals += [d for d in load_manual_deals() if d["id"] not in ids]
    return deals


def parse_cards(html: str) -> list[dict]:
    """Cada tarjeta arranca en poly-card__portada (imagen) y sigue con el contenido."""
    starts = [m.start() for m in re.finditer(r"poly-card__portada", html)]
    cards = [
        html[s : starts[i + 1] if i + 1 < len(starts) else s + 8000]
        for i, s in enumerate(starts)
    ]
    out = []
    for c in cards:
        title = re.search(r"poly-component__title[^>]*>([^<]{5,150})", c)
        href = re.search(r'href="(https://www\.mercadolibre\.com\.ar/[^"]+)"', c)
        prev = re.search(
            r"andes-money-amount--previous.*?fraction[^>]*>([\d.]+)", c, re.S
        )
        cur = re.search(r"poly-price__current.*?fraction[^>]*>([\d.]+)", c, re.S)
        off = re.search(r"(\d{1,2})\s*%\s*OFF", c)
        img = re.search(
            r'poly-component__picture"[^>]*src="(https://http2\.mlstatic\.com/[^"]+)"', c
        )
        if not img:
            img = re.search(
                r'<img[^>]*src="(https://http2\.mlstatic\.com/D_[^"]+)"', c
            )
        if not (title and href and prev and cur and off):
            continue
        url = href.group(1)
        mla = re.search(r"MLA-?(\d{6,13})", url.split("?")[0].split("#")[0])
        deal_id = f"MLA{mla.group(1)}" if mla else f"T{abs(hash(title.group(1)))}"
        try:
            price_prev = parse_price(prev.group(1))
            price_cur = parse_price(cur.group(1))
        except ValueError:
            continue
        if price_cur >= price_prev:
            continue
        out.append(
            {
                # La tarjeta trae el contador de ML → oferta relámpago.
                "relampago": "highlight-countdown" in c,
                "id": deal_id,
                "title": unescape(title.group(1)).strip(),
                "url": url.split("?")[0].split("#")[0],
                "price_prev": price_prev,
                "price_cur": price_cur,
                "discount": int(off.group(1)),
                "img": img.group(1) if img else None,
            }
        )
    return out


# ---------------------------------------------------------------- historial de precios

PRICE_HISTORY_PATH = BASE_DIR / "state" / "price_history.json"
HIST_MIN_AGE_DAYS = 3        # historia mínima antes de declarar "precio más bajo"
HIST_INFLATED_MARGIN = 0.95  # lo vimos ≥5% más barato → el descuento está inflado
SUBIO_MIN_DESCUENTO = 15     # ya estaba en la web y subió: sigue, con el precio de hoy, si ML marca este descuento o más
HIST_MAX_ITEMS = 6000


def load_price_history() -> dict:
    try:
        with open(PRICE_HISTORY_PATH, encoding="utf-8") as f:
            return json.load(f)
    except (FileNotFoundError, json.JSONDecodeError):
        return {}


def save_price_history(history: dict) -> None:
    if len(history) > HIST_MAX_ITEMS:
        keep = sorted(history.items(), key=lambda kv: kv[1]["last_ts"], reverse=True)
        history = dict(keep[:HIST_MAX_ITEMS])
    PRICE_HISTORY_PATH.parent.mkdir(parents=True, exist_ok=True)
    with open(PRICE_HISTORY_PATH, "w", encoding="utf-8") as f:
        json.dump(history, f, ensure_ascii=False, separators=(",", ":"))


# ---------------------------------------------------------------- precio testigo (Cyber Monday)

# Precio "de antes" para comparar en el Cyber Monday y el Black Friday: el
# mínimo y el máximo que vimos de cada producto en las semanas previas. En
# noviembre la web muestra "en octubre estuvo a $X" junto a cada oferta. Se
# registra solo dentro de la ventana; afuera el archivo queda congelado (es la
# evidencia). Para el año que viene: nuevo archivo y nuevas fechas.
TESTIGO_PATH = BASE_DIR / "state" / "precio_testigo_2026.json"
TESTIGO_DESDE = "2026-10-03"
TESTIGO_HASTA = "2026-11-01"   # inclusive: el Cyber arranca el lunes 2/11


def update_testigo(deals: list[dict], path: Path = TESTIGO_PATH,
                   today: str | None = None) -> int:
    """Suma los precios de hoy al registro testigo. Devuelve cuántos
    productos tiene el registro (0 si hoy está fuera de la ventana)."""
    today = today or (datetime.now(timezone.utc) - timedelta(hours=3)).strftime("%Y-%m-%d")
    if not (TESTIGO_DESDE <= today <= TESTIGO_HASTA) or not deals:
        return 0
    try:
        with open(path, encoding="utf-8") as f:
            data = json.load(f)
    except (FileNotFoundError, json.JSONDecodeError):
        data = {"desde": TESTIGO_DESDE, "hasta": TESTIGO_HASTA, "items": {}}
    items = data.setdefault("items", {})
    for d in deals:
        price = d["price_cur"]
        it = items.get(d["id"])
        if it is None:
            items[d["id"]] = {"t": d["title"][:90], "min": price, "min_ts": today,
                              "max": price, "dias": 1, "ult": today}
            continue
        if price < it["min"]:
            it["min"], it["min_ts"] = price, today
        it["max"] = max(it["max"], price)
        if it["ult"] != today:
            it["dias"] += 1
            it["ult"] = today
    data["actualizado"] = today
    path.parent.mkdir(parents=True, exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, separators=(",", ":"))
    return len(items)


def _days_between(a: str, b: str) -> int:
    return abs((datetime.fromisoformat(b) - datetime.fromisoformat(a)).days)


def annotate_price_history(deals: list[dict], history: dict) -> None:
    """Cruza cada oferta con la historia previa y registra los precios de hoy.

    hist_low: hay ≥ HIST_MIN_AGE_DAYS de historia del producto y el precio de
    hoy es el más bajo que vimos (habilita el badge en las captions).
    inflada: lo vimos ≥5% más barato antes — el descuento contra price_prev
    no es real y la oferta se descarta del ranking.

    Antes de pisar el historial con el precio de hoy, deja en la oferta el
    mínimo previo, su fecha y desde cuándo seguimos el producto
    (hist_min_prev, hist_min_prev_ts, hist_first_ts): es la evidencia de por
    qué quedó inflada, y después de esta función el historial ya no la tiene.
    """
    today = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    for d in deals:
        price = d["price_cur"]
        h = history.get(d["id"])
        if h:
            d["hist_min_prev"] = h["min"]
            d["hist_min_prev_ts"] = h["min_ts"]
            d["hist_first_ts"] = h["first_ts"]
            d["hist_low"] = (
                _days_between(h["first_ts"], today) >= HIST_MIN_AGE_DAYS
                and price <= h["min"]
            )
            d["inflada"] = h["min"] < price * HIST_INFLATED_MARGIN
            if price < h["min"]:
                h["min"], h["min_ts"] = price, today
            h["last"], h["last_ts"] = price, today
        else:
            d["hist_low"] = False
            d["inflada"] = False
            history[d["id"]] = {
                "min": price, "min_ts": today,
                "first_ts": today,
                "last": price, "last_ts": today,
            }


# ---------------------------------------------------------------- descuentos inflados del día

# Muestra de las ofertas marcadas como infladas en cada corrida, para la página
# /descuentos-inflados del sitio y el bloque de la home. Es un dato, no un
# juicio: el precio tachado que muestra ML contra el mínimo que registramos
# antes. Los links van SIN afiliado a propósito: no se gana plata con un
# descuento que el sitio dice que no es real.
INFLADAS_PATH = BASE_DIR.parent / "frontend" / "data" / "infladas.json"
INFLADAS_MAX = 12
# Un mínimo previo de menos de la mitad del precio de hoy casi siempre es otra
# variante o publicación bajo el mismo código, o una lectura mal hecha: no se
# muestra como caso (el conteo del estudio no cambia).
INFLADAS_MIN_RATIO = 0.5


def build_infladas(deals: list[dict], limit: int = INFLADAS_MAX,
                   now: datetime | None = None) -> dict:
    """Arma el payload de infladas.json: las `limit` ofertas infladas con más
    diferencia relativa entre el precio de hoy y el mínimo registrado ANTES de
    esta corrida (hist_min_prev, que deja annotate_price_history)."""
    now = now or datetime.now(timezone.utc)
    infladas = [d for d in deals if d.get("inflada")]
    casos = []
    for d in infladas:
        precio, minimo = d.get("price_cur"), d.get("hist_min_prev")
        if not precio or not minimo or minimo < precio * INFLADAS_MIN_RATIO:
            continue
        casos.append({
            "id": d["id"],
            "titulo": d["title"],
            "url": d["url"].split("?")[0].split("#")[0],
            "img": d.get("img"),
            "precio_hoy": precio,
            "precio_tachado": d["price_prev"],
            "descuento_anunciado": d["discount"],
            "minimo_registrado": minimo,
            "minimo_fecha": d.get("hist_min_prev_ts"),
            "visto_desde": d.get("hist_first_ts"),
            "diferencia_pct": round((1 - minimo / precio) * 100),
        })
    casos.sort(key=lambda c: (-(1 - c["minimo_registrado"] / c["precio_hoy"]),
                              -c["precio_hoy"], c["id"]))
    return {
        "actualizado": now.isoformat(timespec="seconds"),
        "fecha": now.strftime("%Y-%m-%d"),
        "infladas_detectadas": len(infladas),
        "items": casos[:limit],
    }


def write_infladas(deals: list[dict], path: Path = INFLADAS_PATH,
                   now: datetime | None = None) -> dict:
    payload = build_infladas(deals, now=now)
    path.parent.mkdir(parents=True, exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=1)
    print(f"[info] sitio: {len(payload['items'])} infladas de muestra en {path.name} "
          f"({payload['infladas_detectadas']} detectadas)")
    return payload


# ---------------------------------------------------------------- sitio web

# Costos de vender en ML desde el 1/09/2026 (ayuda oficial, verificada el
# 27/09/2026). Réplica de frontend/lib/costosml.ts, que es la fuente del sitio:
# cargo por vender de 11,62% a 17,75% según categoría (se usa el punto medio),
# costo fijo por unidad solo por debajo de $33.000 y, en "premium", 6 cuotas al
# mismo precio (+13,40%). No incluye envío ni impuestos propios del vendedor.
CARGO_MIN_PCT = 11.62
CARGO_MAX_PCT = 17.75
CARGO_REFERENCIA_PCT = 14.69  # punto medio del rango, igual que costosml.ts
CUOTAS_6_PCT = 13.40
COMISION_CLASICA_PCT = CARGO_REFERENCIA_PCT / 100
COMISION_PREMIUM_PCT = (CARGO_REFERENCIA_PCT + CUOTAS_6_PCT) / 100
UMBRAL_COSTO_FIJO_ARS = 33000.0
COSTO_FIJO_FLEX = [(14999, 1330.0), (23999, 2740.0), (32999, 3320.0)]


def costo_fijo(precio: float) -> float:
    if precio >= UMBRAL_COSTO_FIJO_ARS:
        return 0.0
    return next((c for hasta, c in COSTO_FIJO_FLEX if precio <= hasta), 0.0)

SITE_DATA_PATH = BASE_DIR.parent / "frontend" / "data" / "productos_rentables.json"

# Los JSON de frontend/data son públicos (repo de GitHub): sus links salen con
# `matt_word=repo` para que el panel de ML separe los clics que vengan de ahí.
# El sitio los vuelve a `web` al leerlos (frontend/lib/productos.ts y
# seguimiento.ts), así que lo que ve el visitante no cambia.
ETIQUETA_REPO = "repo"


def etiquetar_repo(texto: str) -> str:
    return texto.replace("matt_word=web&", f"matt_word={ETIQUETA_REPO}&").replace(
        "matt_word=web\"", f"matt_word={ETIQUETA_REPO}\"")

# El bot lee las 20 páginas de /ofertas (~700 productos) para encontrar los de
# ticket alto (aires, colchones, herramientas), que en las 3 primeras casi no
# aparecen. A la web van TODOS los de categoría con peso (alimentan las
# páginas /categoria/*) más los mejores N del resto, para que /hoy no se
# vuelva una lista de 700 tarjetas ni el build genere 700 calculadoras.
SITE_GENERAL_LIMIT = 150
# Con las páginas por categoría los prioritarios pasan de ~20 a ~300 por
# corrida: tope por ganancia esperada para que el build no se dispare.
SITE_PRIORITARIO_LIMIT = 300


def _prioritario(d: dict) -> bool:
    """Siempre va a la web: comisión alta, fecha comercial vigente o relámpago."""
    return (
        comision_estimada(d["title"]) > 1.0
        or temporada_boost(d["title"]) > 1.0
        or bool(d.get("relampago"))
    )


def select_site_deals(deals: list[dict], limit: int = SITE_GENERAL_LIMIT) -> list[dict]:
    """Ofertas que van a la web: sin infladas, todas las de categoría con
    peso de comisión y los `limit` mejores del resto (mínimos históricos
    primero, después % OFF). Conserva el orden original del scrape."""
    reales = [d for d in deals if not d.get("inflada")]
    resto = [d for d in reales if not _prioritario(d)]
    resto.sort(key=lambda d: (bool(d.get("hist_low")), d["discount"]), reverse=True)
    elegidos = {d["id"] for d in resto[:limit]}
    prioritarios = sorted((d for d in reales if _prioritario(d)), key=ganancia_esperada, reverse=True)
    elegidos.update(d["id"] for d in prioritarios[:SITE_PRIORITARIO_LIMIT])
    return [d for d in reales if d["id"] in elegidos]


def deals_para_sitio(deals: list[dict], scrape: bool) -> list[dict]:
    """Con escaneo, el recorte de select_site_deals. Con el escaneo pausado
    van TODAS las manuales (sin infladas): los topes eran para ~1.500
    escaneadas y con carga a mano dejaban afuera ofertas ya elegidas
    (19/10: 362 cargadas, 300 en la web)."""
    return select_site_deals(deals) if scrape else [d for d in deals if not d.get("inflada")]


# ---------------------------------------------------------------- páginas de precio

# Productos de ticket alto que seguimos con serie diaria de precios para las
# páginas /precio/[slug] del sitio. A diferencia de productos_rentables.json
# (que rota 3×/día), este archivo es persistente: la URL de cada producto
# sigue viva aunque hoy no esté en oferta, y la serie crece con el tiempo.
SEGUIMIENTO_PATH = BASE_DIR.parent / "frontend" / "data" / "seguimiento.json"
SEGUIMIENTO_MIN_GANANCIA = 12000   # ganancia esperada mínima para abrir página
# 1500: con 500 se reemplazaba el 80% de las fichas por semana (27/09→04/10:
# 403 de 500) y las páginas que Google ya indexaba pasaban a redirigir.
SEGUIMIENTO_MAX_ITEMS = 3000
# 3000 (19/10): con la carga manual masiva (898 en una noche) el tope de 1500
# borró 207 fichas que Google ya conocía. El límite de 60 días sigue podando.
SEGUIMIENTO_MAX_DIAS = 60          # sin verlo en /ofertas por más → se borra
SEGUIMIENTO_MAX_PUNTOS = 180


def slug_producto(title: str, deal_id: str) -> str:
    t = unescape(title).lower()
    for a, b in zip("áéíóúüñ", "aeiouun"):
        t = t.replace(a, b)
    t = re.sub(r"[^a-z0-9]+", "-", t).strip("-")
    t = "-".join(t.split("-")[:9])
    return f"{t}-{deal_id.lower()}"


_SLUG_ENLAZADO = re.compile(r"""['"`/]([a-z0-9-]+-mlau?\d{6,})(?=['"`?#])""")


def slugs_enlazados(front: Path = BASE_DIR.parent / "frontend") -> set[str]:
    """Slugs de fichas /precio/ escritos a mano en el sitio (guías, bloques del inicio).
    Esas fichas no se recortan: si se borran, el enlace da 404."""
    return {s for carpeta in ("app", "components", "lib")
            for f in (front / carpeta).rglob("*.ts*")
            for s in _SLUG_ENLAZADO.findall(f.read_text(encoding="utf-8"))}


def update_seguimiento(deals: list[dict], history: dict, affiliate_id: str,
                       path: Path = SEGUIMIENTO_PATH, today: str | None = None) -> dict:
    today = today or datetime.now(timezone.utc).strftime("%Y-%m-%d")
    try:
        with open(path, encoding="utf-8") as f:
            data = json.load(f)
    except (FileNotFoundError, json.JSONDecodeError):
        data = {"items": {}}
    items = data.setdefault("items", {})
    word_web = os.getenv("ML_WORD_WEB", "web")
    for d in deals:
        nuevo = d["id"] not in items
        if nuevo and (d.get("inflada") or ganancia_esperada(d) < SEGUIMIENTO_MIN_GANANCIA):
            continue
        it = items.setdefault(d["id"], {
            "slug": slug_producto(d["title"], d["id"]),
            "serie": [],
        })
        it.update({
            "titulo": d["title"],
            "url": affiliate_url(d["url"], affiliate_id, word_web),
            "img": d.get("img") or it.get("img"),
            "precio_lista": d["price_prev"],
            "ultimo_visto": today,
            "relampago": bool(d.get("relampago")),
        })
        h = history.get(d["id"], {})
        it["min"] = h.get("min", d["price_cur"])
        it["min_ts"] = h.get("min_ts", today)
        it["desde"] = h.get("first_ts", today)
        serie = it["serie"]
        if serie and serie[-1][0] == today:
            serie[-1][1] = min(serie[-1][1], d["price_cur"])
        else:
            serie.append([today, d["price_cur"]])
        del serie[:-SEGUIMIENTO_MAX_PUNTOS]
    limite = (datetime.fromisoformat(today) - timedelta(days=SEGUIMIENTO_MAX_DIAS)).strftime("%Y-%m-%d")
    enlazados = slugs_enlazados()
    vivos = [(k, v) for k, v in items.items() if v["ultimo_visto"] >= limite or v["slug"] in enlazados]
    # Al recortar, quedan las vistas más recientemente y, entre ellas, las de
    # más historial: son las páginas que Google ya conoce.
    vivos.sort(key=lambda kv: (kv[1]["slug"] in enlazados, kv[1]["ultimo_visto"], len(kv[1]["serie"])), reverse=True)
    data["items"] = dict(vivos[:SEGUIMIENTO_MAX_ITEMS])
    data["actualizado"] = today
    path.parent.mkdir(parents=True, exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        f.write(etiquetar_repo(json.dumps(data, ensure_ascii=False, separators=(",", ":"))))
    return data


def manual_vencida(item: dict, hoy: date | None = None) -> bool:
    """¿Es una oferta manual del sitio con más de MANUAL_MAX_DIAS desde que se
    vio el precio? Sin `precio_visto` (productos viejos del escaneo) no se poda."""
    visto = item.get("precio_visto")
    if not visto:
        return False
    hoy = hoy or datetime.now(timezone.utc).date()
    try:
        return (hoy - date.fromisoformat(visto)).days > MANUAL_MAX_DIAS
    except ValueError:
        return False


def write_site_data(deals: list[dict], affiliate_id: str,
                    exclusive_ids: set[str] | None = None,
                    history: dict | None = None,
                    mezclar: bool = False,
                    subieron: list[dict] | None = None) -> None:
    """Actualiza el JSON de CalculadoraML con las ofertas del día.

    mezclar=True (escaneo de ML pausado): las ofertas nuevas se SUMAN al
    catálogo que ya está (no lo reemplazan, así el sitio no se queda con 2
    productos) y `scraped_at` conserva la fecha vieja salvo que haya ofertas
    cargadas a mano después de esa fecha: el cartel «Actualizado» de la web
    tiene que decir la verdad.

    subieron: ofertas releídas que quedaron infladas (las vimos más baratas). Si ya
    estaban en la web, pasan al precio de hoy mientras Mercado Libre les marque
    SUBIO_MIN_DESCUENTO o más; con menos, salen. Antes quedaba la entrada vieja y
    la web mostraba un precio más barato que el real (1/1/2027). Las que no estaban
    no entran: no se suman infladas nuevas.

    Las ofertas exclusivas del canal de Telegram se excluyen de la web para
    que el "SOLO EN EL CANAL" sea verdad — es el gancho para sumar miembros.
    """
    exclusive_ids = exclusive_ids or set()
    history = history or {}
    word_web = os.getenv("ML_WORD_WEB", "web")
    previo: dict = {}
    if mezclar:
        try:
            with open(SITE_DATA_PATH, encoding="utf-8") as f:
                previo = json.load(f)
        except (FileNotFoundError, json.JSONDecodeError):
            pass
    en_web = {i.get("id_ml"): i for i in previo.get("items", [])}
    releidas = {d["id"]: d for d in subieron or [] if d["id"] in en_web}
    deals = deals + [d for d in releidas.values() if d["discount"] >= SUBIO_MIN_DESCUENTO]
    items = []
    for d in deals:
        if d["id"] in exclusive_ids:
            continue
        precio = float(d["price_cur"])
        fijo = costo_fijo(precio)
        margen_clasico = precio - precio * COMISION_CLASICA_PCT - fijo
        margen_premium = precio - precio * COMISION_PREMIUM_PCT - fijo
        if margen_clasico <= 0:
            continue
        # Fuente catálogo sin precio anterior (discount 0): no se inventa
        # tachado ni "0% OFF"; el sitio los trata como precio sin descuento.
        con_desc = d["discount"] > 0 and d["price_prev"] > d["price_cur"]
        items.append(
            {
                "id_ml": d["id"],
                "titulo": d["title"],
                "categoria_principal": "ofertas del día",
                "precio_actual": round(precio, 2),
                "precio_anterior": d["price_prev"] if con_desc else None,
                "descuento_pct": d["discount"] if con_desc else None,
                "minimo_historico": bool(d.get("hist_low")),
                "relampago": bool(d.get("relampago")),
                # Ganancia esperada relativa (precio × peso de comisión): la
                # web ordena por esto para mostrar primero el ticket alto.
                "prioridad": round(ganancia_esperada(d)),
                # Dato propio para la web (tabla "precios de referencia"):
                # el mínimo que registramos y desde cuándo seguimos el precio.
                "precio_minimo_registrado": history.get(d["id"], {}).get("min"),
                "seguimiento_desde": history.get(d["id"], {}).get("first_ts"),
                "moneda": "ARS",
                "ventas_estimadas": None,
                "url_producto": affiliate_url(d["url"], affiliate_id, word_web),
                "url_imagen": d["img"],
                **({"precio_visto": d["agregada"]} if d.get("agregada") else {}),
                "comision_clasica_pct": COMISION_CLASICA_PCT,
                "comision_premium_pct": COMISION_PREMIUM_PCT,
                "retencion_iibb_pct": 0.0,
                # Desde el 1/09/2026: costo fijo por unidad (< $33.000), no envío.
                "costo_envio_base_ars": fijo,
                "margen_neto_clasico_ars": round(margen_clasico, 2),
                "margen_neto_premium_ars": round(margen_premium, 2),
            }
        )
    scraped_at = datetime.now(timezone.utc).isoformat(timespec="seconds")
    if previo:
        nuevos = {i["id_ml"] for i in items}
        vigentes = [i for i in previo.get("items", [])
                    if i.get("id_ml") not in nuevos and i.get("id_ml") not in releidas
                    and not manual_vencida(i)]
        items = items + vigentes
        # Si entraron ofertas cargadas después de la fecha que muestra el
        # sitio, el catálogo SÍ se actualizó ahora (cartel «hace 6 días»
        # con ofertas cargadas hoy espantaba compradores).
        previo_ts = previo.get("metadata", {}).get("scraped_at")
        ultima_carga = max((d["agregada"] for d in deals if d.get("agregada")), default="")
        if previo_ts and ultima_carga <= previo_ts[:10]:
            scraped_at = previo_ts
    payload = {
        "metadata": {
            "scraped_at": scraped_at,
            "fuente": "mercadolibre.com.ar/ofertas",
            "total_items": len(items),
        },
        "items": items,
    }
    SITE_DATA_PATH.parent.mkdir(parents=True, exist_ok=True)
    with open(SITE_DATA_PATH, "w", encoding="utf-8") as f:
        f.write(etiquetar_repo(json.dumps(payload, ensure_ascii=False, indent=1)))
    print(f"[info] sitio: {len(items)} productos escritos en {SITE_DATA_PATH.name}")


# ---------------------------------------------------------------- afiliados

def affiliate_url(url: str, affiliate_id: str, word: str | None = None) -> str:
    """Link con tracking. En ML la etiqueta de atribución va en matt_word
    (verificado en el linkbuilder: matt_word=telegram/instagram/threads);
    matt_tool es fijo. Sin etiqueta específica usa la general (affiliate_id)."""
    if not affiliate_id:
        return url
    sep = "&" if "?" in url else "?"
    return f"{url}{sep}matt_word={word or affiliate_id}&matt_tool=37267219"


def cuantos_facebook(slot: str) -> int:
    """Posts de Facebook por run: 3 al mediodía y a la tarde, 2 a la noche
    (8 por día). Facebook trajo 51 visitas en 7 días con 1-2 posts diarios
    (20/10), más que IG y Telegram juntos; con 5 por día pasó de 10 a 27
    visitas diarias (21-22/10). Runs fuera de horario: ninguno."""
    return {"midday": 3, "evening": 3, "night": 2}.get(slot, 0)


def run_slot(hour_utc: int) -> str:
    """En cuál de los 3 runs diarios estamos: 'midday', 'evening' o 'night'.

    Los crons de GitHub Actions llegan atrasados por horas (el de las 15 UTC
    arranca ~18:xx, el de las 00 ~03:xx), así que se usan ventanas anchas que
    no se pisan en vez de la hora exacta."""
    if 15 <= hour_utc <= 19:
        return "midday"
    if 20 <= hour_utc <= 23:
        return "evening"
    if 0 <= hour_utc <= 4:
        return "night"
    return "other"


SITE_DOMAIN = "cazadordeofertas.com.ar"


def site_url(source: str) -> str:
    """Link al sitio propio con utm_source, para ver desde qué canal llega la
    gente en Clarity (Telegram no manda referrer desde su app)."""
    return f"https://{SITE_DOMAIN}/?utm_source={source}&utm_medium=social"


def paginas_existentes(path: Path | None = None) -> dict[str, str]:
    """id_ml → slug de las páginas /precio/[slug] que YA están publicadas
    (seguimiento.json antes de actualizarlo en esta corrida: una página nueva
    recién existe después del próximo deploy)."""
    try:
        with open(path or SEGUIMIENTO_PATH, encoding="utf-8") as f:
            items = json.load(f).get("items", {})
        return {k: v["slug"] for k, v in items.items() if v.get("slug")}
    except (FileNotFoundError, json.JSONDecodeError, AttributeError, TypeError):
        return {}


# Sin ficha /precio, las ofertas de las categorías que más ganancia dejan
# (panel 27/09-03/10: notebooks + celulares + colchones = 65% de la web) van a
# su comparativa en vez de a /hoy: la visita cae entre productos del mismo tipo.
# Solo si el título ARRANCA con la palabra: "Funda para celular" no es un celular.
COMPARATIVA_POR_PRODUCTO = (
    (("notebook", "laptop"), "/mejores/mejores-notebooks"),
    (("celular", "smartphone"), "/mejores/mejores-celulares"),
    (("colchon",), "/mejores/mejores-colchones"),
    (("aire acondicionado",), "/mejores/mejores-aires-acondicionados"),
    (("smart tv", "televisor"), "/mejores/mejores-smart-tv"),
    (("lavarropas", "lavasecarropas"), "/mejores/mejores-lavarropas"),
    (("heladera",), "/mejores/mejores-heladeras"),
)
# Dirección corta de cada comparativa (redirects en frontend/next.config.mjs).
CORTO_COMPARATIVA = {
    "/mejores/mejores-notebooks": "notebooks",
    "/mejores/mejores-celulares": "celulares",
    "/mejores/mejores-colchones": "colchones",
    "/mejores/mejores-aires-acondicionados": "aires",
    "/mejores/mejores-smart-tv": "tv",
    "/mejores/mejores-lavarropas": "lavarropas",
    "/mejores/mejores-heladeras": "heladeras",
}


def comparativa_de(title: str) -> str | None:
    t = title.strip().lower().replace("ó", "o")
    for palabras, ruta in COMPARATIVA_POR_PRODUCTO:
        if t.startswith(palabras):
            return ruta
    return None


def web_deal_url(deal: dict, source: str, paginas: dict[str, str] | None = None) -> str:
    """Link a la ficha del producto en el sitio (/precio/[slug]) con UTM; si
    el producto no tiene ficha publicada, a /hoy (donde está la oferta).
    Instagram/Threads mandan acá en vez del link de ML: la web convierte ~12%
    y las redes directo a ML no vendían."""
    utm = f"utm_source={source}&utm_medium=social"
    # utm_content = qué oferta mandó la visita (Clarity lo guarda como etiqueta).
    # Solo en links a NUESTRO sitio: los links de afiliado a ML no se tocan.
    contenido = re.sub(r"[^A-Za-z0-9_-]", "", str(deal.get("id", "")))[:40]
    if contenido:
        utm += f"&utm_content={contenido}"
    slug = (paginas or {}).get(deal.get("id", ""))
    ruta = f"/precio/{slug}" if slug else comparativa_de(deal.get("title", "")) or "/hoy"
    return f"https://{SITE_DOMAIN}{ruta}?{utm}"


def canal_link(deal: dict, affiliate_id: str, word: str, source: str,
               paginas: dict[str, str] | None = None) -> str:
    """Link principal de una oferta para un canal (Facebook, YouTube,
    WhatsApp...): siempre el sitio con UTM (web_deal_url: la ficha /precio/[slug]
    si está publicada; si no, su comparativa o /hoy). 29/11: la semana 22-28/11
    el sitio convirtió 6,9 % y WhatsApp directo a ML, 0 ventas.
    `affiliate_id` y `word` quedan por compatibilidad con los llamadores."""
    return web_deal_url(deal, source, paginas)


def telegram_links(deal: dict, affiliate_id: str, word: str,
                   paginas: dict[str, str] | None = None) -> tuple[str, str | None]:
    """(link principal, link directo a ML o None) para un post del canal.
    Mismo criterio que IG/Threads (web_deal_url): si el producto tiene ficha
    /precio/[slug] publicada, el principal va a la web con UTM (la web hizo el
    100% de la ganancia 22-28/09) y el de ML (matt_word=telegram) queda como
    secundario. Sin ficha, desde el 29/11 también va a la web (comparativa o
    /hoy). Solo la exclusiva del canal (no sale en la web) sigue a ML directo."""
    ml = affiliate_url(deal["url"], affiliate_id, word)
    if deal.get("canal_exclusiva"):
        return ml, None
    return web_deal_url(deal, "telegram", paginas), ml


def verificador_url(source: str) -> str:
    """Link directo al verificador de la home (pegás un link de ML y te dice
    si el descuento es real). utm_campaign lo separa del resto en Clarity."""
    return f"https://{SITE_DOMAIN}/?utm_source={source}&utm_medium=social&utm_campaign=verificador#verificador"


# Línea para sumar a los posts: lleva gente al verificador del sitio.
VERIF_CTA = "🔍 ¿Viste otro descuento en ML y no sabés si es real? Pegá el link en {url} y fijate."

# Canal de WhatsApp: se menciona de forma sobria (1 post de Telegram por día,
# el último del run de la noche, y el post de texto diario de Threads). Nunca
# en todos los posts. Override por env var si el canal cambia.
WHATSAPP_CHANNEL_URL = os.getenv(
    "WHATSAPP_CHANNEL_URL", "https://whatsapp.com/channel/0029Vb9CICi7DAWspd4ius2Z"
)
WA_CTA = "💬 También en WhatsApp: {url}"

# Límites de largo: caption de foto en Telegram y post de Threads.
TG_CAPTION_MAX = 1024
THREADS_MAX = 500


def tg_visible_len(html: str) -> int:
    """Largo que cuenta Telegram para el caption: texto visible (sin tags
    HTML, con entidades resueltas) en unidades UTF-16."""
    texto = unescape(re.sub(r"<[^>]+>", "", html))
    return len(texto.encode("utf-16-le")) // 2


def con_whatsapp(texto: str, limite: int, medir=len) -> str:
    """Suma la línea del canal de WhatsApp al final si entra en el límite;
    si se pasa, devuelve el texto intacto (nunca se recorta la oferta)."""
    if not WHATSAPP_CHANNEL_URL:
        return texto
    extendido = f"{texto}\n\n{WA_CTA.format(url=WHATSAPP_CHANNEL_URL)}"
    return extendido if medir(extendido) <= limite else texto


# ---------------------------------------------------------------- telegram

def tg_call(token: str, method: str, payload: dict) -> dict:
    data = json.dumps(payload).encode()
    req = urllib.request.Request(
        f"https://api.telegram.org/bot{token}/{method}",
        data=data,
        headers={"Content-Type": "application/json"},
    )
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.load(resp)


def tg_error(e: "urllib.error.HTTPError") -> str:
    """Motivo que devuelve Telegram (el 400 pelado no dice nada)."""
    try:
        return f"{e.code} {json.load(e).get('description', '')}"
    except Exception:  # noqa: BLE001
        return str(e)


def esc(s: str) -> str:
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def deal_caption(deal: dict, link: str, whatsapp: bool = False) -> str:
    ahorro = deal["price_prev"] - deal["price_cur"]
    # Sello de exclusiva: la razón para estar en el canal y no solo en IG/web.
    exclusiva = (
        "🔒 <b>SOLO EN EL CANAL</b> — esta no la publicamos ni en Instagram ni en la web\n\n"
        if deal.get("canal_exclusiva")
        else ""
    )
    badge = (
        "📉 <b>El precio más bajo que registramos</b>\n"
        if deal.get("hist_low")
        else ""
    )
    relampago = (
        "⚡ <b>OFERTA RELÁMPAGO</b> — dura pocas horas o hasta agotar stock\n\n"
        if deal.get("relampago")
        else ""
    )
    sello = sello_temporada(deal["title"])
    regalo = f"<b>{sello}</b>\n\n" if sello else ""
    if regalo and (cuenta := cuenta_regresiva(deal["title"])):
        regalo += f"{esc(cuenta)}\n\n"
    caption = (
        f"{exclusiva}{relampago}{regalo}"
        f"🔥 <b>{deal['discount']}% OFF</b> — {esc(deal['title'])}\n\n"
        f"❌ Antes: <s>{fmt_price(deal['price_prev'])}</s>\n"
        f"✅ Ahora: <b>{fmt_price(deal['price_cur'])}</b>\n"
        f"💸 Te ahorrás {fmt_price(ahorro)}\n"
        f"{('💳 ' + esc(deal['cuotas']) + chr(10)) if deal.get('cuotas') else ''}"
        f"{badge}\n"
        f"🛒 {link}"
    )
    if whatsapp:
        caption = con_whatsapp(caption, TG_CAPTION_MAX, medir=tg_visible_len)
    return caption


def tg_keyboard(deal: dict, link: str, ml_link: str | None = None) -> dict:
    """Botones del post. Con ml_link, `link` es la ficha de la web y ML queda
    como segundo botón (link directo de afiliado, sin ocultar)."""
    landing = landing_temporada(deal["title"], "telegram")
    mas = (
        {"text": landing[0], "url": landing[1]}
        if landing
        else {"text": "🔎 Más ofertas en el sitio", "url": site_url("telegram")}
    )
    principal = (
        [[{"text": "📊 Ver precio e historial", "url": link}],
         [{"text": "🛒 Ir directo a ML", "url": ml_link}]]
        if ml_link
        else [[{"text": "🛒 Ver oferta en ML", "url": link}]]
    )
    return {
        "inline_keyboard": principal + [
            [mas],
            [{"text": "🔍 ¿Otro descuento es real? Verificalo", "url": verificador_url("telegram")}],
        ]
    }


def post_deal(token: str, channel: str, deal: dict, link: str, dry: bool,
              whatsapp: bool = False, ml_link: str | None = None) -> bool:
    caption = deal_caption(deal, link, whatsapp=whatsapp)
    keyboard = tg_keyboard(deal, link, ml_link)
    if dry:
        print("=" * 60)
        print(f"[DRY] canal {channel} | img={bool(deal['img'])}")
        print(caption)
        return True
    try:
        if deal["img"]:
            try:
                tg_call(
                    token,
                    "sendPhoto",
                    {
                        "chat_id": channel,
                        "photo": deal["img"],
                        "caption": caption,
                        "parse_mode": "HTML",
                        "reply_markup": keyboard,
                    },
                )
                return True
            except urllib.error.HTTPError as e:
                # Foto que Telegram no puede bajar o caption > 1024: no perder
                # la oferta, mandarla como texto (límite 4096).
                print(f"[warn] sendPhoto {deal['id']} falló ({tg_error(e)}), va como texto")
        tg_call(
            token,
            "sendMessage",
            {
                "chat_id": channel,
                "text": caption,
                "parse_mode": "HTML",
                "reply_markup": keyboard,
            },
        )
        return True
    except Exception as e:  # noqa: BLE001
        detalle = tg_error(e) if isinstance(e, urllib.error.HTTPError) else e
        print(f"[error] no pude publicar {deal['id']}: {detalle}")
        return False


def send_ig_kit(token: str, admin: str, deal: dict, link: str, dry: bool) -> None:
    """Manda al admin el pack listo para publicar en Instagram (2 min de trabajo)."""
    caption_ig = (
        f"🔥 {deal['title'][:60]}\n"
        f"Precio de hoy: {fmt_price(deal['price_cur'])}\n"
        f"Stock y precio pueden volar 🏃\n"
        f"👉 Link en historias y en el canal de Telegram (bio)\n\n"
        f"{ig_hashtags()}"
    )
    msg = (
        f"📸 <b>KIT INSTAGRAM DE HOY</b>\n\n"
        f"1️⃣ Imagen del producto:\n{deal['img'] or '(sin imagen)'}\n\n"
        f"2️⃣ Caption para el post/story (tocá para copiar):\n"
        f"<code>{esc(caption_ig)}</code>\n\n"
        f"3️⃣ Link de afiliado para el sticker de la story:\n{link}\n\n"
        f"⏱ 2 minutos: story con la imagen + sticker de link. Listo."
    )
    if dry:
        print("=" * 60)
        print(f"[DRY] IG kit → {admin}\n{msg}")
        return
    try:
        tg_call(
            token,
            "sendMessage",
            {"chat_id": admin, "text": msg, "parse_mode": "HTML",
             "disable_web_page_preview": True},
        )
    except Exception as e:  # noqa: BLE001
        print(f"[warn] IG kit no enviado: {e}")


def story_kit(deal: dict, affiliate_id: str, word: str,
              paginas: dict[str, str] | None = None,
              story_url: str | None = None) -> str:
    """Kit para que el admin suba la story con sticker de link (la API de IG
    publica stories pero no permite stickers). Trae la placa y los dos links
    a pegar: la ficha de la web (convierte más y se mide con UTM) y el link
    de afiliado de ML directo, con la etiqueta de Instagram."""
    web = web_deal_url(deal, "instagram", paginas)
    ml = affiliate_url(deal["url"], affiliate_id, word)
    return "\n".join([
        "📲 <b>KIT STORY CON LINK</b>",
        f"{esc(deal['title'][:70])} · {fmt_price(deal['price_cur'])}",
        "",
        "1️⃣ Placa 9:16 (o el video de Don Ofertín de hoy):",
        esc(story_url or deal.get("img") or "(sin imagen)"),
        "",
        "2️⃣ Sticker \"Enlace\" → web (recomendado):",
        f"<code>{esc(web)}</code>",
        "",
        "3️⃣ Segundo sticker → Mercado Libre directo (afiliado):",
        f"<code>{esc(ml)}</code>",
        "",
        f"🔎 Todas las de hoy: <code>{esc(site_url('instagram'))}</code>",
    ])


def send_story_kit(token: str, admin: str, kit: str, story_url: str | None,
                   dry: bool) -> None:
    """Manda la placa 9:16 como archivo (sin la compresión de Telegram, para
    guardarla en el celu y subirla tal cual) con el kit de links como texto
    al pie. Si no hay placa o falla el envío, va el kit solo."""
    if dry or not story_url:
        alert_admin(token, admin, kit, dry, html=True)
        return
    try:
        tg_call(token, "sendDocument", {
            "chat_id": admin, "document": story_url, "caption": kit[:1024],
            "parse_mode": "HTML",
        })
    except Exception as e:  # noqa: BLE001
        print(f"[warn] placa de story no enviada como archivo: {e}")
        alert_admin(token, admin, kit, dry, html=True)


def wa_kit(deals: list[dict], affiliate_id: str, word: str,
           paginas: dict[str, str] | None = None) -> str:
    """Mensaje listo para copiar y pegar en el canal de WhatsApp.

    WhatsApp no tiene API para publicar en canales (y las librerías no
    oficiales arriesgan el número), así que el bot se lo manda al admin por
    Telegram y él lo pega a mano. Texto plano: WhatsApp usa *negrita*."""
    lineas = ["🎯 *Ofertas cazadas de hoy*", ""]
    for d in deals[:3]:
        sello = sello_temporada(d["title"])
        if d.get("relampago"):
            lineas.append("⚡ Relámpago: dura pocas horas")
        elif sello:
            lineas.append(sello)
        elif d.get("hist_low"):
            lineas.append("📉 El precio más bajo que registramos")
        lineas += [
            f"*{d['discount']}% OFF* {d['title'][:80]}",
            f"Antes {fmt_price(d['price_prev'])} → *{fmt_price(d['price_cur'])}*",
            canal_link(d, affiliate_id, word, "whatsapp", paginas),
            "",
        ]
    landing = next(
        (lt for d in deals[:3] if (lt := landing_temporada(d["title"], "whatsapp"))), None
    )
    if landing:
        lineas.append(f"{landing[0]}: {landing[1]}")
    lineas.append(f"🔎 Todas las de hoy: {site_url('whatsapp')}")
    lineas.append("(Links de afiliado: el precio para vos es el mismo)")
    return "\n".join(lineas)


def alert_admin(token: str, admin: str, text: str, dry: bool, html: bool = False) -> None:
    if dry:
        print(f"[DRY] alerta admin: {text}")
        return
    payload = {"chat_id": admin, "text": text}
    if html:
        payload.update(parse_mode="HTML", disable_web_page_preview=True)
    try:
        tg_call(token, "sendMessage", payload)
    except Exception as e:  # noqa: BLE001
        print(f"[warn] alerta no enviada: {e}")


# ---------------------------------------------------------------- instagram

IG_GRAPH = "https://graph.instagram.com/v23.0"
THREADS_GRAPH = "https://graph.threads.net/v1.0"
FB_GRAPH = "https://graph.facebook.com/v23.0"


def ig_call(method: str, path: str, params: dict, base: str = IG_GRAPH) -> dict:
    """Llamada a la Instagram/Threads API. Devuelve el JSON parseado."""
    query = urllib.parse.urlencode(params)
    if method == "GET":
        req = urllib.request.Request(f"{base}/{path}?{query}")
    else:
        req = urllib.request.Request(f"{base}/{path}", data=query.encode())
    try:
        with urllib.request.urlopen(req, timeout=60) as resp:
            return json.load(resp)
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", "replace")
        raise RuntimeError(f"API {e.code} en /{path}: {body[:300]}") from e


def ig_image_url(img: str) -> str:
    """Tarjeta de ML (thumbnail .webp) → imagen grande en JPEG (IG exige JPEG)."""
    out = img.replace("D_Q_NP_", "D_NQ_NP_")
    out = re.sub(r"-[A-Z]{1,2}\.webp$", "-F.jpg", out)
    out = re.sub(r"\.webp$", ".jpg", out)
    return out


# Ganchos rotativos para que los posts no salgan siempre con el mismo formato.
IG_HOOKS = [
    "🚨 ALERTA DE PRECIO",
    "🎯 CAZADA DEL DÍA",
    "🔥 OFERTA REAL, CERO HUMO",
    "⚡ PRECIO DE HOY",
    "👀 PRECIO VISTO HOY",
]

# Sin ganchos que hablen de "bajó" o de descuentos (regla 24/11/2026: nada de
# %, "Estaba" ni precio tachado en IG/FB/Threads): solo el precio de hoy.
TH_HOOKS = [
    "🚨 Alerta de precio:",
    "🎯 Cazada del día:",
    "🔥 Encontré esto y tuve que compartirlo:",
    "⚡ Precio de hoy:",
    "👀 Ojo con esto:",
]

# Pool de hashtags: cada post lleva una mezcla distinta — hashtags idénticos
# en todos los posts son señal de contenido repetitivo para el filtro de IG.
IG_HASHTAG_POOL = [
    "#ofertas", "#descuentos", "#mercadolibre", "#argentina", "#ahorro",
    "#ofertasargentina", "#promos", "#ofertasdeldia", "#preciosbajos",
    "#compras", "#descuentosargentina", "#ahorrar",
]


def ig_hashtags(n: int = 6) -> str:
    return " ".join(["#cazadordeofertas"] + random.sample(IG_HASHTAG_POOL, n - 1))


# Destacados que el dueño ya armó a mano en el perfil de IG. Es solo una
# sugerencia para la alerta de Telegram — no hay API de Meta para destacados,
# así que el paso de arrastrar la story sigue siendo 100% manual.
DESTACADO_KEYWORDS = {
    "Tecnología": ["smart tv", "auricular", "notebook", "celular", "smartphone",
                   "tablet", "parlante", "bocina", "cámara", "camara", "airpods",
                   "mouse", "teclado", "monitor", "impresora", "router"],
    "Hogar": ["aire acondicionado", "colchón", "colchon", "sommier", "lavarropas",
              "secarropas", "heladera", "microondas", "cafetera", "pava",
              "aspiradora", "ventilador", "licuadora", "freidora", "plancha"],
    "Herramientas": ["taladro", "amoladora", "compresor", "soldadora", "sierra",
                      "atornillador", "hidrolavadora", "generador"],
    "Deportes": ["bicicleta", "cinta", "mancuerna", "pesa", "gimnasio", "spinning",
                 "bici", "pelota", "running"],
    "Salud": ["tensiómetro", "tensiometro", "termómetro", "termometro", "masajeador",
              "báscula", "bascula", "balanza"],
    "Cuidado Personal": ["afeitadora", "secador", "planchita", "depiladora",
                          "cepillo eléctrico", "cepillo electrico"],
    "Invierno": ["calefactor", "estufa", "frazada", "manta"],
}


def sugerir_destacado(title: str) -> str | None:
    t = title.lower()
    for destacado, keywords in DESTACADO_KEYWORDS.items():
        if any(k in t for k in keywords):
            return destacado
    return None


# Actualización 2026-09-21 (panel, 180 días): Gastronomía y Hotelería también
# paga 15% — se agregó al tramo alto.
# Actualización 2026-09-23 (panel, 30 días 24/ago-22/sep): el mes lo hicieron
# ventas de Climatización ($52k, 1 unidad, 7%), Herramientas Eléctricas ($28k,
# 15%) y Camas/Colchones ($25k, 15%) — categorías que hasta ahora no tenían
# peso propio y competían en igualdad con cualquier producto sin señal. Se
# agregan acá. El patrón se repite: pocas ventas de ticket alto en categorías
# de comisión alta valen más que muchos clics en productos baratos.
# Pesos de comisión estimada por categoría. El scraper de /ofertas no trae la
# categoría real de ML (pedirla individual por producto son ~100 requests
# extra por corrida, riesgo de baneo de IP — ver CLAUDE.md). Se aproxima por
# palabras clave del título, mismo patrón que sugerir_destacado().
#
# Los pesos salen del panel de afiliados (2026-06 a 2026-09, retribución real
# por categoría vendida): Embalaje y Logística / Gastronomía y Hotelería /
# Herramientas Eléctricas / Camas y Colchones 15%, Climatización / Pequeños
# Electrodomésticos y Monitores 7%, Seguridad para el Hogar / Materiales de
# Obra / Pinturería / Camping / Librería 4%, Accesorios para Cámaras /
# Periféricos / Tablets 2%. Es una muestra chica (~26 ventas) — no es la tabla
# oficial de comisiones de ML, es la mejor aproximación que tenemos con datos
# reales. Ajustable acá mismo si el patrón cambia con más ventas.
#
# No reemplaza al %OFF ni al mínimo histórico como criterio principal (una
# oferta mala sigue sin publicarse) — solo desempata a favor de la categoría
# que más comisión paga cuando hay varias candidatas parejas.
CATEGORY_COMMISSION_WEIGHT: list[tuple[float, list[str]]] = [
    (1.8, [  # Embalaje y Logística ~15%
        "caja de embalaje", "cinta de embalar", "film stretch", "sunchos",
        "bolsa doypack", "precinto", "papel burbuja", "rollo de embalaje",
        "cinta adhesiva", "etiqueta autoadhesiva", "zuncho",
    ]),
    (1.8, [  # Gastronomía y Hotelería ~15% (freidora industrial: $23.8k de un pedido)
        "freidora industrial", "freidora doble", "horno industrial",
        "cocina industrial", "horno pizzero", "amasadora", "cortadora de fiambre",
        "exhibidora", "plancha industrial", "procesadora industrial",
        "cafetera industrial", "mesa de acero inoxidable", "campana industrial",
    ]),
    (1.8, [  # Herramientas Eléctricas ~15% (taladro+atornillador: $28.4k de un pedido)
        "taladro", "atornillador", "amoladora", "esmeril angular", "lijadora",
        "rotomartillo", "sierra circular", "sierra caladora", "soldadora",
        "compresor de aire", "motosierra", "desmalezadora", "bordeadora",
        "hidrolavadora",
    ]),
    (1.8, [  # Camas, Colchones y Accesorios ~15% (colchón: $24.8k de un pedido)
        "colchon", "colchón", "sommier", "sommiers",
    ]),
    (1.4, [  # Climatización ~7% (aire acondicionado split: $52k de un pedido)
        "aire acondicionado", "acondicionado split", "split frio calor",
        "split frío calor", "split inverter",
    ]),
    (1.4, [  # Pequeños Electrodomésticos / Monitores y Accesorios ~7%
        "monitor", "freidora de aire", "cafetera", "pava eléctrica",
        "pava electrica", "licuadora", "batidora", "aspiradora", "plancha",
        "ventilador", "heladera", "microondas", "extractor",
    ]),
    (1.4, [  # Accesorios para Vehículos (ESTIMADO, sin ventas aún: validar
        # en el panel de afiliados → Categorías y ajustar el peso).
        "neumatico", "neumático", "cubierta rodado", "llanta", "amortiguador",
        "pastillas de freno", "kit de distribucion", "kit de distribución",
        "bateria para auto", "batería para auto", "bateria 12v", "batería 12v",
        "estereo", "estéreo", "autoestereo", "stereo para auto",
        "camara de retroceso", "cámara de retroceso", "cubre asiento",
        "portaequipaje", "barras de techo", "arrancador", "booster",
        "compresor 12v", "optica", "óptica", "faro led", "cubre volante",
        "alfombra para auto", "cera para auto", "lustradora",
    ]),
    (1.4, [  # Televisores 7% (smart TV: $28.3k de un pedido) y línea blanca
        # grande (estimado igual que heladera). Tienen página /categoria/*.
        "smart tv", "televisor", "google tv", "lavarropas", "lavasecarropas",
        "secarropas", "lavavajillas", "freezer", "termotanque", "calefon", "calefón",
        # Cocinas/hornos: mismo tramo estimado que línea blanca (sin ventas aún).
        "cocina a gas", "cocina multigas", "cocina electrica", "cocina eléctrica",
        "horno electrico", "horno eléctrico", "anafe",
    ]),
    (1.15, [  # Seguridad / Materiales de obra / Pinturería / Camping / Librería ~4%
        "cerradura", "alarma", "sensor de", "cámara de seguridad",
        "camara de seguridad", "candado", "pintura", "látex", "latex",
        "esmalte sintético", "esmalte sintetico", "membrana", "pastina",
        "cemento", "revoque", "hidrófugo", "hidrofugo", "carpa", "reposera",
        "mochila de camping", "libro", "cuaderno", "anotador",
    ]),
]


# Celulares y notebooks pagan 7 % (panel de afiliados 28/09-22/10: 9 celulares
# $820k y 7 notebooks $566k, los dos rubros que más dejaron). No estaban en la
# tabla y el ranking los trataba como ~2,5 %. Los accesorios (fundas, cargadores,
# mochilas) NO son de ese rubro y quedan afuera.
TECNO_PALABRAS = ("celular", "smartphone", "iphone", "notebook", "laptop", "macbook")
TECNO_ACCESORIOS = (
    "funda", "case ", "carcasa", "soporte", "cargador", "cable", "vidrio", "templado",
    "protector", "mochila", "bolso", "maletin", "maletín", "cooler", "base ", "teclado",
    "mouse", "bateria", "batería", "auricular", "pie para", "trípode", "tripode",
    "repuesto", "pantalla para", "modulo", "módulo", "lamina", "lámina", "sticker", "skin",
)


def es_equipo_tecno(title: str) -> bool:
    t = title.lower()
    return any(k in t for k in TECNO_PALABRAS) and not any(k in t for k in TECNO_ACCESORIOS)


def comision_estimada(title: str) -> float:
    """Peso relativo (no la comisión real) para desempatar el ranking a favor
    de categorías que históricamente pagaron más. 1.0 = categoría sin señal
    (electrónica de ticket alto tipo cámaras/tablets/periféricos, ~2%, o
    cualquier producto que no matchea ninguna keyword)."""
    t = title.lower()
    if es_equipo_tecno(title):
        return 1.4
    for weight, keywords in CATEGORY_COMMISSION_WEIGHT:
        if any(k in t for k in keywords):
            return weight
    return 1.0


# Fechas comerciales de Argentina: en cada ventana, los rubros que la gente
# sale a comprar pesan más. (mes, día) inclusivo. El Día de la Madre es el
# 3er domingo de octubre; la ventana cubre las 3 semanas previas de compra.
KEYWORDS_CYBER = [
    "smart tv", "notebook", "celular", "consola", "playstation",
    "lavarropas", "heladera", "monitor", "lavavajillas", "aire acondicionado",
]

TEMPORADAS: list[tuple[tuple[int, int], tuple[int, int], float, list[str]]] = [
    ((9, 25), (10, 18), 1.5, [  # Día de la Madre (18/10/2026): sello y landing hasta ese día
        "perfume", "secador de pelo", "planchita", "alisadora", "rizador",
        "smartwatch", "reloj", "cartera", "bata", "masajeador", "cafetera",
        "freidora de aire", "robot aspiradora", "aspiradora robot", "batidora",
        "licuadora", "mixer", "maquina de coser", "máquina de coser",
        "auriculares", "celular", "tablet", "anteojos de sol", "set de cuidado",
        "depiladora", "joya", "aros", "colgante", "pulsera",
        # Ticket alto: lo que de verdad vendió (colchón, tablet, gazebo).
        "colchon", "colchón", "sommier", "gazebo", "aspiradora",
        "horno electrico", "horno eléctrico", "microondas", "robot de cocina",
        "cafetera expreso", "notebook",
        # Ventas reales de afiliados (sep-2026): lavarropas y smart TV.
        "lavarropas", "smart tv", "televisor",
        # Guías nuevas de ticket alto (oct-2026) y regalos de cocina.
        "lavavajillas", "parlante", "kindle", "bateria de cocina",
        "batería de cocina", "set de ollas", "pava electrica", "pava eléctrica",
    ]),
    ((9, 21), (2, 28), 1.3, [  # Primavera-verano: calor y aire libre
        "aire acondicionado", "ventilador", "pileta", "piscina", "reposera",
        "parrilla", "heladera portatil", "heladera portátil", "conservadora",
        "bicicleta", "carpa", "sombrilla", "climatizador",
        "freezer", "juego de jardin", "juego de jardín", "hamaca", "toldo",
        "gazebo", "inflable", "pelopincho",
    ]),
    # Pico de búsquedas de calor (tendencias ML oct-2026: "aire acondicionado
    # inverter", "frío calor", "portátil"; ventiladores y piletas con cada ola
    # de calor). Pesa más que el resto del verano y tiene guía propia en la web.
    ((10, 1), (2, 15), 1.45, [
        "aire acondicionado", "split", "aire portatil",
        "aire portátil", "climatizador", "ventilador", "pileta", "piscina",
    ]),
    # Cyber Monday 2026 (CACE, oficial): lunes 2 al miércoles 4/11; Black
    # Friday: viernes 27/11. Dos ventanas (misma lista) para que cada una
    # lleve a su landing; la del Cyber arranca una semana antes.
    # Pre-Cyber (después del Día de la Madre): solo el botón a /cyber-monday,
    # sin plus en el ranking. Las páginas del Cyber ya rankean (GSC 04/10:
    # "aire acondicionado cyber monday" pos ~17) y necesitan visitas antes del 2/11.
    ((10, 19), (10, 25), 1.0, KEYWORDS_CYBER),
    ((10, 26), (11, 4), 1.3, KEYWORDS_CYBER),  # Cyber Monday: ticket alto
    ((11, 5), (12, 2), 1.3, KEYWORDS_CYBER),   # Black Friday
    ((12, 1), (12, 24), 1.4, [  # Navidad
        "consola", "playstation", "nintendo", "bicicleta", "monopatin",
        "monopatín", "auriculares", "smartwatch", "perfume", "parlante",
        "lego", "tablet",
    ]),
    # Reyes Magos (6/1): cruza de año; regalos para chicos. Landing: /regalos-navidad
    ((12, 25), (1, 6), 1.4, [  # Reyes
        "juguete", "lego", "bicicleta", "monopatin", "monopatín", "consola",
        "nintendo", "playstation", "muñeca", "muneca", "pelota", "patines",
        "rollers", "peluche", "didactico", "didáctico", "rompecabezas",
        "juego de mesa", "auto a control", "drone", "tablet",
    ]),
    ((6, 1), (6, 21), 1.5, [  # Día del Padre (3er domingo de junio)
        "taladro", "atornillador", "parrilla", "smartwatch", "reloj",
        "perfume", "herramienta", "cafetera", "afeitadora", "barbero",
    ]),
    ((7, 25), (8, 17), 1.4, [  # Día de las Infancias (3er domingo de agosto)
        "bicicleta", "monopatin", "monopatín", "consola", "lego", "tablet",
    ]),
]


def _en_ventana(hoy: datetime, desde: tuple[int, int], hasta: tuple[int, int]) -> bool:
    md = (hoy.month, hoy.day)
    if desde <= hasta:
        return desde <= md <= hasta
    return md >= desde or md <= hasta  # cruza fin de año


# Sello visible en los posts cuando el producto entra en una fecha de regalo
# (la clave es el inicio de la ventana en TEMPORADAS).
SELLOS_TEMPORADA = {
    (9, 25): "🎁 Idea de regalo para el Día de la Madre",
    (12, 1): "🎄 Idea de regalo para Navidad",
    (12, 25): "👑 Idea de regalo para Reyes",
    (6, 1): "🎁 Idea de regalo para el Día del Padre",
    (7, 25): "🎁 Idea de regalo para el Día de las Infancias",
}


# Landing de la fecha: los posts con sello enlazan ahí en vez de la home.
LANDINGS_TEMPORADA = {
    (9, 25): ("🎁 Más regalos para el Día de la Madre", "dia-de-la-madre"),
    (10, 19): ("💻 Cyber Monday (2 al 4/11): qué ofertas son reales", "cyber-monday"),
    (10, 26): ("💻 Cyber Monday: qué ofertas son reales", "cyber-monday"),
    (11, 5): ("🖤 Black Friday: qué ofertas son reales", "black-friday"),
    (12, 1): ("🎄 Más regalos para Navidad", "regalos-navidad"),
    (12, 25): ("👑 Más regalos para Reyes", "regalos-navidad"),
}

# Fecha del regalo (fija en el calendario) para la cuenta regresiva de los
# posts. Solo las de fecha fija o ya calculada para este año; el Día del Padre
# y el de las Infancias cambian de día cada año: se suman cuando se actualicen.
FECHAS_TEMPORADA = {
    (9, 25): ((10, 18), "el Día de la Madre", "domingo 18/10"),
    (12, 1): ((12, 24), "Nochebuena", "24/12"),
    (12, 25): ((1, 6), "Reyes", "6/1"),
}
# Desde cuántos días antes se muestra la cuenta regresiva.
CUENTA_REGRESIVA_DIAS = 14


def cuenta_regresiva(title: str, hoy: datetime | None = None) -> str:
    """Línea "⏰ Faltan N días para el Día de la Madre…" si el producto es
    regalo de una fecha cercana; "" si no aplica. Pide mirar la fecha de
    entrega en ML: no prometemos plazos de envío, los define cada vendedor."""
    hoy = hoy or datetime.now(timezone.utc) - timedelta(hours=3)
    t = title.lower()
    for desde, hasta, _peso, keywords in TEMPORADAS:
        fecha = FECHAS_TEMPORADA.get(desde)
        if not fecha or not _en_ventana(hoy, desde, hasta) or not _menciona(t, keywords):
            continue
        (mes, dia), nombre, texto = fecha
        anio = hoy.year + (1 if mes < hoy.month else 0)
        dias = (datetime(anio, mes, dia) - datetime(hoy.year, hoy.month, hoy.day)).days
        if dias < 0 or dias > CUENTA_REGRESIVA_DIAS:
            return ""
        if dias == 0:
            return f"🎁 Hoy es {nombre}"
        cuando = "Falta 1 día" if dias == 1 else f"Faltan {dias} días"
        return (
            f"⏰ {cuando} para {nombre} ({texto}): fijate la fecha de entrega "
            f"en ML antes de comprar"
        )
    return ""


# Desde este precio un regalo de temporada suma un plus en el ranking: la
# comisión es un % del precio y las ventas reales fueron de ticket alto.
REGALO_TICKET_ALTO = 80_000
REGALO_TICKET_ALTO_BOOST = 1.2


def _menciona(t: str, keywords: list[str]) -> bool:
    """Palabra que EMPIEZA con la keyword ("aros" no matchea "faros")."""
    return any(re.search(r"\b" + re.escape(k), t) for k in keywords)


def sello_temporada(title: str, hoy: datetime | None = None) -> str:
    """Texto del sello de regalo vigente para este producto, o ""."""
    hoy = hoy or datetime.now(timezone.utc) - timedelta(hours=3)
    t = title.lower()
    for desde, hasta, _peso, keywords in TEMPORADAS:
        sello = SELLOS_TEMPORADA.get(desde)
        if sello and _en_ventana(hoy, desde, hasta) and _menciona(t, keywords):
            return sello
    return ""


def landing_temporada(title: str, source: str, hoy: datetime | None = None) -> tuple[str, str] | None:
    """(texto, url) de la landing de la fecha vigente si el producto es regalo
    de esa fecha; None si no aplica."""
    hoy = hoy or datetime.now(timezone.utc) - timedelta(hours=3)
    t = title.lower()
    for desde, hasta, _peso, keywords in TEMPORADAS:
        landing = LANDINGS_TEMPORADA.get(desde)
        if landing and _en_ventana(hoy, desde, hasta) and _menciona(t, keywords):
            texto, slug = landing
            return texto, f"https://{SITE_DOMAIN}/{slug}?utm_source={source}&utm_medium=social&utm_campaign={slug}"
    return None


def temporada_boost(title: str, hoy: datetime | None = None) -> float:
    """Multiplicador por fecha comercial vigente (1.0 si no aplica)."""
    hoy = hoy or datetime.now(timezone.utc) - timedelta(hours=3)
    t = title.lower()
    boost = 1.0
    for desde, hasta, peso, keywords in TEMPORADAS:
        if _en_ventana(hoy, desde, hasta) and _menciona(t, keywords):
            boost = max(boost, peso)
    return boost


# % de comisión aproximado de cada tramo de peso (panel de afiliados). El peso
# sirve para desempatar; la ganancia esperada necesita el % real, porque un
# celular de $1,7M al ~2,5% deja menos que un aire de $880k al 7%.
COMISION_PCT_POR_PESO = {1.8: 0.15, 1.4: 0.07, 1.15: 0.04, 1.0: 0.025}


# Plus por unidad (panel ML 28/09-05/10: $1,12M, todo vía web). Los productos
# del 15% (colchones, sommiers, herramientas eléctricas) rinden más por venta
# y los mejores días convirtieron 26-28%; aires y heladeras (ticket alto, 7%)
# también merecen subir. Es un multiplicador chico: el %OFF y el mínimo
# histórico siguen mandando; la variedad la garantiza elegir_estrella().
CATEGORIA_PLUS: list[tuple[float, list[str]]] = [
    (1.25, ["colchon", "colchón", "sommier", "taladro", "atornillador",
            "amoladora", "rotomartillo", "sierra circular", "sierra caladora",
            "soldadora", "compresor de aire", "hidrolavadora", "lijadora"]),
    (1.15, ["aire acondicionado", "acondicionado split", "split frio calor",
            "split frío calor", "split inverter", "heladera"]),
]


def categoria_plus(title: str) -> float:
    t = title.lower()
    if es_equipo_tecno(title):
        return 1.15  # ~$80-90k por venta (los 2 rubros que más dejaron)
    for plus, keywords in CATEGORIA_PLUS:
        if any(k in t for k in keywords):
            return plus
    return 1.0


# Familias fijas para la variedad de IG (6/12/2026: el feed era puras
# notebooks porque no tenían familia y None nunca se limita). Orden = prioridad.
FAMILIAS_IG: list[tuple[str, re.Pattern]] = [
    ("notebook", re.compile(
        r"notebook|laptop|ultrabook|macbook|chromebook|ideapad|thinkpad|zenbook|vivobook"
        r"|galaxy book|\b2[- ]en[- ]1\b.*\b(ssd|ram|intel|ryzen|core|windows|touch|tactil)\b")),
    ("consola", re.compile(
        r"consola|playstation|\bps[45]\b|xbox|nintendo|\bswitch (2|oled|lite)\b|steam deck")),
    ("monitor", re.compile(r"\bmonitor")),
    ("tv", re.compile(r"smart tv|televisor|google tv|\btv\b")),
    ("celular", re.compile(
        r"celular|smartphone|iphone|galaxy (?!tab|watch|buds|book)|motorola moto|\bmoto [eg]\d"
        r"|redmi|xiaomi poco|\bpoco [xmfc]\d")),
]


def categoria_clave(title: str) -> str | None:
    """Familia del producto para la variedad en IG (None = sin familia
    conocida, no se limita). Primero las familias fijas (notebook, consola,
    monitor, tv, celular); después, grupos con un solo rubro = su tramo de
    comisión; en los grupos grandes de electro/línea blanca cuenta la keyword."""
    t = title.lower()
    tn = t.replace("á", "a").replace("é", "e").replace("í", "i").replace("ó", "o").replace("ú", "u")
    for fam, rx in FAMILIAS_IG:
        if rx.search(tn):
            return fam
    for i, (_w, keywords) in enumerate(CATEGORY_COMMISSION_WEIGHT):
        for k in keywords:
            if k in t:
                if i in (5, 7):  # electro chico / línea blanca: por keyword
                    return k.replace("ó", "o").replace("í", "i")
                return f"g{i}"
    return None


# Kit de WhatsApp: lo reenvía el dueño a mano, así que va lo mejor del catálogo
# (no las 3 primeras publicadas en la corrida, que salían desmalezadoras y
# hidrolavadoras industriales). Compra de casa, ticket alto, descuento real.
WA_KIT_PRECIO_MIN = 150_000
WA_KIT_DESC_MIN = 20
WA_KIT_NO_CASA = re.compile(
    r"industrial|gastron|amasadora|cortadora de fiambre|freidora industrial|horno pizzero|"
    r"taladro de banco|desmalezadora|motoguada|soldadora|compresor", re.I)


def recent_kit_ids(hours: int = 48, path: Path | None = None) -> set[str]:
    """IDs mandados en el kit de WhatsApp en las últimas `hours` horas."""
    path = path or POSTS_LOG_PATH
    ids: set[str] = set()
    if not path.exists():
        return ids
    limite = datetime.now(timezone.utc) - timedelta(hours=hours)
    for line in path.read_text(encoding="utf-8").splitlines():
        try:
            e = json.loads(line)
            if e.get("ch") == "whatsapp_kit" and datetime.fromisoformat(e["ts"]) >= limite:
                ids.add(e["id"])
        except (ValueError, KeyError):
            continue
    return ids


def elegir_kit_wa(deals: list[dict], respaldo: list[dict], recientes: set[str],
                  n: int = 3) -> list[dict]:
    """Las `n` mejores para el kit: mínimo histórico primero, después ganancia
    esperada; una por familia de producto; sin infladas, sin equipos de
    negocio y sin repetir lo mandado hace poco. Completa con `respaldo`."""
    pool = [
        d for d in deals
        if not d.get("inflada") and d["id"] not in recientes
        and d["price_cur"] >= WA_KIT_PRECIO_MIN and (d.get("discount") or 0) >= WA_KIT_DESC_MIN
        and not WA_KIT_NO_CASA.search(d["title"])
    ]
    pool.sort(key=lambda d: (not d.get("hist_low"), -ganancia_esperada(d)))
    elegidas: list[dict] = []
    familias: set[str] = set()
    for d in pool:
        fam = categoria_clave(d["title"]) or title_key(d["title"])
        if fam in familias:
            continue
        familias.add(fam)
        elegidas.append(d)
        if len(elegidas) == n:
            return elegidas
    ids = {d["id"] for d in elegidas}
    return elegidas + [d for d in respaldo if d["id"] not in ids][: n - len(elegidas)]


IG_CHANNELS = ("ig", "reel")
IG_VENTANA = 6
IG_MAX_MISMA_CATEGORIA = 2
IG_MAX_POR_FAMILIA = {"notebook": 1}  # pedido del dueño 6/12: «puras notebook en el ig»


def categorias_recientes_ig(n: int = IG_VENTANA, path: Path | None = None) -> list[str | None]:
    """Familias de las últimas `n` publicaciones de IG (feed + reel) del log."""
    path = path or POSTS_LOG_PATH
    if not path.exists():
        return []
    filas = []
    for line in path.read_text(encoding="utf-8").splitlines():
        try:
            e = json.loads(line)
        except ValueError:
            continue
        if e.get("ch") in IG_CHANNELS and e.get("title"):
            filas.append(categoria_clave(e["title"]))
    return filas[-n:]


def familia_saturada(c: str | None, recientes: list[str | None]) -> bool:
    """¿Publicar esta familia ahora rompe la variedad de IG? Nunca dos seguidas
    de la misma familia; en la ventana de 6 (últimas 5 + la nueva) como mucho
    2 por familia (1 para notebooks). None = sin familia, nunca se limita."""
    if c is None:
        return False
    if recientes and recientes[-1] == c:
        return True
    previas = recientes[-(IG_VENTANA - 1):]
    return previas.count(c) >= IG_MAX_POR_FAMILIA.get(c, IG_MAX_MISMA_CATEGORIA)


IG_TICKET_BAJO_MAX = 80_000   # pedido del dueño 6/12: «de vez en cuando cosas de ticket bajo»
IG_TICKET_BAJO_DESC_MIN = 30  # el ticket bajo solo entra con buen descuento
IG_CADA_BAJO = 5              # 1 de cada 5: toca bajo si las últimas 4 fueron altas


def es_ticket_bajo(d: dict) -> bool:
    return d["price_cur"] < IG_TICKET_BAJO_MAX and (d.get("discount") or 0) >= IG_TICKET_BAJO_DESC_MIN


def precios_recientes_ig(n: int = IG_CADA_BAJO - 1, path: Path | None = None) -> list[int]:
    """Precios de las últimas `n` publicaciones de IG (feed + reel) del log."""
    path = path or POSTS_LOG_PATH
    if not path.exists():
        return []
    precios = []
    for line in path.read_text(encoding="utf-8").splitlines():
        try:
            e = json.loads(line)
        except ValueError:
            continue
        if e.get("ch") in IG_CHANNELS and isinstance(e.get("price"), (int, float)):
            precios.append(e["price"])
    return precios[-n:]


def toca_ticket_bajo(precios: list[int] | None) -> bool:
    """True si las últimas IG_CADA_BAJO-1 publicaciones fueron todas de ticket alto."""
    n = IG_CADA_BAJO - 1
    return bool(precios) and len(precios) >= n and all(p >= IG_TICKET_BAJO_MAX for p in precios[-n:])


def elegir_estrella(to_post: list[dict], recientes: list[str | None],
                    pool: list[dict] | None = None,
                    precios_recientes: list[int] | None = None) -> list[dict]:
    """Elige to_post[0] (el que usan IG, reel, Threads y Facebook) entre el
    lote y `pool` (catálogo de la corrida, ordenado por el llamador), sin
    saturar familias de IG (ver familia_saturada) ni marcas excluidas/infladas.
    Ticket alto primero (orden del lote, después del pool); cada ~5 posts de IG
    uno de ticket bajo con buen descuento (ver toca_ticket_bajo). Si la
    estrella sale del pool, el lote conserva su largo (sale la última). Si no
    hay nada no saturado queda el orden original (no hay otra cosa)."""
    if not to_post:
        return to_post
    ids = {d["id"] for d in to_post}
    extra = [d for d in pool or [] if d["id"] not in ids]
    libres = [d for d in to_post + extra
              if not d.get("inflada") and not marca_excluida(d["title"])
              and not familia_saturada(categoria_clave(d["title"]), recientes)]
    bajos = [d for d in libres if es_ticket_bajo(d)]
    altos = [d for d in libres if d["price_cur"] >= IG_TICKET_BAJO_MAX]
    # Mezcla (6/12): 1 de cada ~5 de ticket bajo con buen descuento; el resto,
    # ticket alto (to_post y pool ya vienen por ganancia esperada). Sin bajo
    # válido no se fuerza: va ticket alto y se reintenta en la próxima corrida.
    if toca_ticket_bajo(precios_recientes) and bajos:
        orden = sorted(bajos, key=lambda d: -(d.get("discount") or 0))
    else:
        orden = altos + [d for d in libres if d not in altos]
    if not orden:
        return to_post
    d = orden[0]
    if d["id"] in ids:
        i = to_post.index(d)
        return [d] + to_post[:i] + to_post[i + 1:]
    return [d] + to_post[:-1] if len(to_post) > 1 else [d]


def ganancia_esperada(deal: dict) -> float:
    """Pesos que deja una venta, en relativo: precio × peso de comisión.
    Una venta de un aire de $800k deja ~100 veces más que un juguete de $8k,
    así que el ticket manda. Mínimo histórico y relámpago suman un plus
    porque convierten más (precio verificado / urgencia real de ML)."""
    score = (
        deal["price_cur"]
        * COMISION_PCT_POR_PESO.get(comision_estimada(deal["title"]), 0.025)
        * temporada_boost(deal["title"])
        * categoria_plus(deal["title"])
    )
    if deal.get("hist_low"):
        score *= 1.3
    if deal.get("relampago"):
        score *= 1.2
    if deal["price_cur"] >= REGALO_TICKET_ALTO and sello_temporada(deal["title"]):
        score *= REGALO_TICKET_ALTO_BOOST
    return score


def ig_caption(deal: dict) -> str:
    """Caption de IG (feed y reel). Regla 24/11/2026: sin %, sin "Estaba" ni
    precio anterior, sin "mínimo histórico" ni ahorro calculado con el
    descuento — solo producto, precio de hoy y cómo llegar a la web."""
    sello = sello_temporada(deal["title"])
    if deal.get("relampago"):
        hook = "⚡ OFERTA RELÁMPAGO: dura pocas horas"
    elif sello:
        hook = sello.upper()
    else:
        hook = random.choice(IG_HOOKS)
    # Fecha comercial: cuenta regresiva + la landing escrita (en IG no hay
    # links). Cyber/Black Friday no llevan sello pero sí la landing.
    regalo_ig = ""
    if sello and (cuenta := cuenta_regresiva(deal["title"])):
        regalo_ig += f"{cuenta}\n"
    if lt := landing_temporada(deal["title"], "instagram"):
        # En IG se tipea: dirección corta si la landing tiene (redirects en next.config.mjs)
        dire = lt[1].split('?')[0].removeprefix('https://')
        dire = dire.replace("/dia-de-la-madre", "/madre").replace("/cyber-monday", "/cyber")
        regalo_ig += f"{lt[0]} → {dire}\n"
    # Notebooks/celulares/colchones (65% de la ganancia): dirección corta a la
    # comparativa, fácil de tipear desde IG (redirect en next.config.mjs).
    if ruta := comparativa_de(deal["title"]):
        corto = CORTO_COMPARATIVA[ruta]
        regalo_ig += f"📊 Compará más {'smart TV' if corto == 'tv' else corto}: cazadordeofertas.com.ar/{corto}\n"
    if regalo_ig:
        regalo_ig += "\n"
    return (
        f"{hook} · {fmt_price(deal['price_cur'])}\n\n"
        f"{deal['title'][:80]}\n\n"
        f"✅ Precio de hoy: {fmt_price(deal['price_cur'])}\n"
        f"{('💳 ' + deal['cuotas'] + chr(10)) if deal.get('cuotas') else ''}"
        f"\n"
        # La web va primero y sola: en IG los links del caption no son
        # clickeables (y la cuenta hoy no puede poner link en la bio), así que
        # se escribe la dirección para tipearla. Telegram queda al final.
        f"{regalo_ig}"
        f"🛒 ¿Lo querés? Entrá a cazadordeofertas.com.ar/ig (escribilo en el "
        f"navegador) y lo comprás desde ahí.\n\n"
        f"🔍 ¿Otro descuento de ML te parece raro? En la web pegás el link y te "
        f"decimos si es real.\n\n"
        f"💾 Guardá este post si lo estás pensando.\n"
        f"📤 Mandáselo a quien lo venía buscando.\n\n"
        f"⏳ En ML los precios cambian sin aviso: si lo venías buscando, miralo hoy.\n\n"
        # Sin @: en IG cualquier "@algo" es una mención clickeable a un perfil
        # de Instagram (si existe una cuenta con ese nombre, va ahí, no a
        # Telegram) — pasó de verdad con una cuenta random homónima.
        f"📲 Más ofertas por día (y algunas exclusivas) en mi Telegram: "
        f"t.me/cazadordeofertasar\n\n"
        f"{ig_hashtags()}"
    )


# Posts de solo texto para Threads (el algoritmo premia lo conversacional).
TH_CONVO = [
    "¿{price} por esto está bien o espero? 🤔\n\n{title}\n\n🛒 {link}\n\nYo digo que estos precios no suelen repetirse, pero se aceptan opiniones.",
    "Debate: {title} a {price}.\n\n¿Se compra o se espera? 👀\n\n🛒 {link}",
    "Si venías esperando una señal para comprar {title}, es esta:\n\nHoy a {price}.\n\n🛒 {link}",
    "Regla del cazador: cuando algo que querías aparece a buen precio, no se duda.\n\n{title} → {price}\n\n🛒 {link}",
]


def th_text_caption(deal: dict, link: str) -> str:
    """Post conversacional de solo texto para Threads (máx 500 chars).

    Es el post diario de la tarde: cierra con la línea del canal de WhatsApp
    solo si entra en los 500."""
    caption = random.choice(TH_CONVO).format(
        title=deal["title"][:60],
        price=fmt_price(deal["price_cur"]),
        link=link,
    )
    if len(caption) > 500:
        caption = (
            f"{deal['title'][:60]} → "
            f"{fmt_price(deal['price_cur'])}\n\n🛒 {link}"
        )
    return con_whatsapp(caption, THREADS_MAX)


def th_caption(deal: dict, link: str) -> str:
    """Caption para Threads: a diferencia de IG, el link va clickeable directo en el texto.

    Threads corta en 500 caracteres — si el link es largo, va la versión corta.
    """
    # Regla 24/11/2026: sin %, "Estaba", precio anterior ni mínimo histórico.
    hook = random.choice(TH_HOOKS)
    remate = "⏳ En ML el precio cambia sin aviso: si lo venías esperando, es ahora."
    caption = (
        f"{hook} {deal['title'][:60]} a {fmt_price(deal['price_cur'])}\n\n"
        f"🛒 {link}\n\n"
        f"{remate}\n\n"
        f"{VERIF_CTA.format(url=verificador_url('threads'))}"
    )
    cuenta = cuenta_regresiva(deal["title"])
    if cuenta and len(caption) + len(cuenta) + 2 <= 500:
        caption = f"{cuenta}\n\n{caption}"
    if len(caption) > 500:
        caption = (
            f"{hook} {deal['title'][:60]} a {fmt_price(deal['price_cur'])}\n\n"
            f"🛒 {link}\n\n"
            f"🔎 {site_url('threads')}"
        )
    return caption


def fb_caption(deal: dict, link: str) -> str:
    """Caption para Facebook: igual que Threads, el link va clickeable directo
    en el texto — a diferencia de Instagram. Facebook no tiene el límite de
    500 caracteres de Threads, así que no hace falta versión corta."""
    # Regla 24/11/2026: sin %, "Estaba", precio anterior ni mínimo histórico.
    hook = random.choice(TH_HOOKS)
    remate = "⏳ En ML el precio cambia sin aviso: si lo venías esperando, es ahora."
    cuenta = cuenta_regresiva(deal["title"])
    return (
        (f"{cuenta}\n\n" if cuenta else "")
        + f"{hook} {deal['title'][:90]}\n\n"
        f"✅ Precio de hoy: {fmt_price(deal['price_cur'])}\n\n"
        f"🛒 Comprá acá: {link}\n\n"
        f"{remate}\n\n"
        f"{VERIF_CTA.format(url=verificador_url('facebook'))}\n\n"
        f"Más ofertas todos los días en {site_url('facebook')} y en nuestro "
        f"canal de Telegram: t.me/cazadordeofertasar"
    )


def prepare_placa(deal: dict, dry: bool, tag: str = "") -> str | None:
    """Genera la placa 4:5, la sube al repo y devuelve su URL pública (o None)."""
    if not deal.get("img"):
        return None
    try:
        from story import render_feed  # requiere Pillow

        req = urllib.request.Request(
            ig_image_url(deal["img"]), headers={"User-Agent": UA}
        )
        with urllib.request.urlopen(req, timeout=30) as resp:
            image_bytes = resp.read()
        suffix = f"-{tag}" if tag else ""
        # Con hora: hay varias corridas por día y cada una publica un producto
        # distinto — sin la hora, la segunda pisaría el archivo de la primera.
        fname = f"feed-{datetime.now(timezone.utc).strftime('%Y%m%d-%H')}{suffix}.jpg"
        out = BASE_DIR / "feed" / fname
        deal["sello_temporada"] = sello_temporada(deal["title"]).lstrip("🎁🎄 ").upper()
        render_feed(deal, image_bytes, out)
        if dry:
            print(f"[DRY] placa renderizada en {out}")
            return None
        if _git_push_file(out, "bot: placa del día [skip ci]"):
            repo = os.getenv("GITHUB_REPOSITORY", "Raifelmolero/cazador-de-ofertas-ar")
            time.sleep(5)
            return f"https://raw.githubusercontent.com/{repo}/main/bot/feed/{fname}"
    except Exception as e:  # noqa: BLE001 — la placa es opcional, la foto no
        print(f"[warn] placa falló: {e}")
    return None


def ig_publish(deal: dict, ig_user_id: str, ig_token: str, dry: bool,
               caption: str | None = None, tag: str = "") -> str | None:
    """Publica la oferta en el feed de IG. Devuelve el permalink o None si falló."""
    chequear_publicable(deal.get("title") or "", caption or "")
    if not deal.get("img"):
        print("[warn] IG: la oferta no tiene imagen, salteo publicación")
        return None
    caption = caption or ig_caption(deal)
    # placa diseñada 4:5 (best-effort); si falla va la foto del producto
    image_url = prepare_placa(deal, dry, tag=tag) or ig_image_url(deal["img"])

    if dry:
        print("=" * 60)
        print(f"[DRY] IG publish → {image_url}\n{caption}")
        return "https://instagram.com/DRY_RUN"

    container = ig_call(
        "POST",
        f"{ig_user_id}/media",
        {"image_url": image_url, "caption": caption, "access_token": ig_token},
    )
    container_id = container["id"]

    # esperar a que el container esté listo (imágenes: casi inmediato)
    for _ in range(10):
        status = ig_call(
            "GET", container_id, {"fields": "status_code", "access_token": ig_token}
        )
        if status.get("status_code") == "FINISHED":
            break
        if status.get("status_code") == "ERROR":
            raise RuntimeError(f"IG container en ERROR: {status}")
        time.sleep(5)

    media = ig_call(
        "POST",
        f"{ig_user_id}/media_publish",
        {"creation_id": container_id, "access_token": ig_token},
    )

    # primer comentario propio con CTA (best-effort; requiere permiso de comentarios)
    try:
        ig_call(
            "POST",
            f"{media['id']}/comments",
            # Sin @: ver el comentario del caption sobre por qué (mención de IG
            # secuestra el link hacia otro perfil, no hacia Telegram).
            {"message": "📲 ¿Querés verlas apenas las encuentro, antes que en el feed? "
                        "Canal de Telegram: t.me/cazadordeofertasar. El link también está en mi bio ⚡",
             "access_token": ig_token},
        )
    except Exception as e:  # noqa: BLE001 — el post ya salió; el comentario es un plus
        print(f"[warn] primer comentario falló: {e}")

    try:
        info = ig_call(
            "GET", media["id"], {"fields": "permalink", "access_token": ig_token}
        )
        return info.get("permalink") or f"media_id {media['id']}"
    except Exception:  # noqa: BLE001 — el post ya salió; el permalink es cosmético
        return f"media_id {media['id']}"


def reel_habilitado() -> bool:
    """El reel solo se publica con un disparo manual explícito: FORCE_REEL=1
    desde workflow_dispatch. En el cron (GITHUB_EVENT_NAME=schedule) nunca,
    aunque alguien deje FORCE_REEL prendido. Ninguna franja lo dispara sola."""
    if os.getenv("GITHUB_EVENT_NAME") == "schedule":
        return False
    return os.getenv("FORCE_REEL") == "1"


def publish_reel(deal: dict, ig_user_id: str, ig_token: str, dry: bool) -> tuple[str | None, bool]:
    """Genera el reel del día (bot/reel.py) y lo publica como REELS en IG.

    También republica el mismo video como story (best-effort). Devuelve
    (permalink del reel o None, si la story del reel salió).
    Requiere ffmpeg en el runner.
    """
    chequear_publicable(deal.get("title") or "")
    if not deal.get("img"):
        print("[warn] Reel: la oferta no tiene imagen, salteo")
        return None, False
    from reel import render_reel  # requiere Pillow + ffmpeg

    req = urllib.request.Request(ig_image_url(deal["img"]), headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=30) as resp:
        image_bytes = resp.read()

    # Un solo estilo (24/11/2026): fondo de rayos amarillo/naranja de marca.
    # Se terminó el A/B v1/v2; en posts_log queda "v": "rayos".
    deal["_reel_version"] = "rayos"
    fname = f"reel-{datetime.now(timezone.utc).strftime('%Y%m%d-%H')}-rayos.mp4"
    out = BASE_DIR / "reels" / fname
    deal["sello_temporada"] = sello_temporada(deal["title"]).lstrip("🎁🎄 ").upper()
    render_reel(deal, image_bytes, out)
    deal["_reel_path"] = str(out)  # lo usa shorts.cross_post (YouTube/TikTok)
    if dry:
        print(f"[DRY] reel renderizado en {out}")
        return None, False

    if not _git_push_file(out, "bot: reel del día [skip ci]"):
        return None, False
    repo = os.getenv("GITHUB_REPOSITORY", "Raifelmolero/cazador-de-ofertas-ar")
    time.sleep(5)
    video_url = f"https://raw.githubusercontent.com/{repo}/main/bot/reels/{fname}"

    container = ig_call(
        "POST",
        f"{ig_user_id}/media",
        {
            "media_type": "REELS",
            "video_url": video_url,
            "caption": ig_caption(deal),
            "share_to_feed": "true",
            "access_token": ig_token,
        },
    )
    container_id = container["id"]

    # el procesamiento de video tarda más que el de imágenes: hasta ~5 min
    for _ in range(30):
        status = ig_call(
            "GET", container_id, {"fields": "status_code", "access_token": ig_token}
        )
        if status.get("status_code") == "FINISHED":
            break
        if status.get("status_code") == "ERROR":
            raise RuntimeError(f"Reel container en ERROR: {status}")
        time.sleep(10)
    else:
        raise RuntimeError("Reel: timeout esperando el procesamiento del video")

    media = ig_call(
        "POST",
        f"{ig_user_id}/media_publish",
        {"creation_id": container_id, "access_token": ig_token},
    )

    story_ok = False
    try:
        story_container = ig_call(
            "POST",
            f"{ig_user_id}/media",
            {"media_type": "STORIES", "video_url": video_url, "access_token": ig_token},
        )
        story_id = story_container["id"]
        for _ in range(30):
            status = ig_call(
                "GET", story_id, {"fields": "status_code", "access_token": ig_token}
            )
            if status.get("status_code") == "FINISHED":
                break
            if status.get("status_code") == "ERROR":
                raise RuntimeError(f"Story del reel en ERROR: {status}")
            time.sleep(10)
        else:
            raise RuntimeError("Story del reel: timeout esperando el procesamiento")
        ig_call(
            "POST",
            f"{ig_user_id}/media_publish",
            {"creation_id": story_id, "access_token": ig_token},
        )
        story_ok = True
    except Exception as e:  # noqa: BLE001 — el reel ya salió; la story es un plus
        print(f"[warn] story del reel falló: {e}")

    try:
        info = ig_call(
            "GET", media["id"], {"fields": "permalink", "access_token": ig_token}
        )
        return info.get("permalink") or f"media_id {media['id']}", story_ok
    except Exception:  # noqa: BLE001 — el reel ya salió; el permalink es cosmético
        return f"media_id {media['id']}", story_ok


def publish_threads(deal: dict, link: str, threads_user_id: str, threads_token: str, dry: bool,
                    caption: str | None = None, tag: str = "th",
                    text_only: bool = False) -> str | None:
    """Publica la oferta en Threads con el link de afiliado clickeable. Devuelve el permalink o None."""
    chequear_publicable(deal.get("title") or "", caption or "")
    if text_only:
        caption = caption or th_text_caption(deal, link)
        image_url = None
    else:
        caption = caption or th_caption(deal, link)
        image_url = prepare_placa(deal, dry, tag=tag) or (ig_image_url(deal["img"]) if deal.get("img") else None)

    if dry:
        print("=" * 60)
        print(f"[DRY] Threads publish → {image_url}\n{caption}")
        return "https://threads.net/DRY_RUN"

    params = {"text": caption, "access_token": threads_token}
    if image_url:
        params["media_type"] = "IMAGE"
        params["image_url"] = image_url
    else:
        params["media_type"] = "TEXT"

    container = ig_call(
        "POST", f"{threads_user_id}/threads", params, base=THREADS_GRAPH
    )
    container_id = container["id"]

    for _ in range(10):
        status = ig_call(
            "GET",
            container_id,
            {"fields": "status", "access_token": threads_token},
            base=THREADS_GRAPH,
        )
        if status.get("status") == "FINISHED":
            break
        if status.get("status") == "ERROR":
            raise RuntimeError(f"Threads container en ERROR: {status}")
        time.sleep(5)

    media = ig_call(
        "POST",
        f"{threads_user_id}/threads_publish",
        {"creation_id": container_id, "access_token": threads_token},
        base=THREADS_GRAPH,
    )
    try:
        info = ig_call(
            "GET",
            media["id"],
            {"fields": "permalink", "access_token": threads_token},
            base=THREADS_GRAPH,
        )
        return info.get("permalink") or f"media_id {media['id']}"
    except Exception:  # noqa: BLE001 — el post ya salió; el permalink es cosmético
        return f"media_id {media['id']}"


def publish_facebook(deal: dict, link: str, page_id: str, page_token: str, dry: bool,
                     caption: str | None = None, tag: str = "fb") -> str | None:
    """Publica la oferta en la página de Facebook con el link de afiliado
    clickeable directo en el texto. Devuelve el permalink o None si falló.

    A diferencia de IG/Threads, la API de páginas de Facebook publica una
    foto en un solo POST (sin contenedor + polling): /{page_id}/photos con
    la imagen y el caption ya la deja publicada.
    """
    chequear_publicable(deal.get("title") or "", caption or "")
    caption = caption or fb_caption(deal, link)
    image_url = prepare_placa(deal, dry, tag=tag) or (ig_image_url(deal["img"]) if deal.get("img") else None)

    if dry:
        print("=" * 60)
        print(f"[DRY] Facebook publish → {image_url}\n{caption}")
        return "https://facebook.com/DRY_RUN"

    if not image_url:
        print("[warn] Facebook: la oferta no tiene imagen, salteo publicación")
        return None

    post = ig_call(
        "POST",
        f"{page_id}/photos",
        {"url": image_url, "caption": caption, "access_token": page_token},
        base=FB_GRAPH,
    )
    post_id = post.get("post_id") or post.get("id")
    if not post_id:
        return None
    try:
        info = ig_call(
            "GET", post_id, {"fields": "permalink_url", "access_token": page_token},
            base=FB_GRAPH,
        )
        return info.get("permalink_url") or f"post_id {post_id}"
    except Exception:  # noqa: BLE001 — el post ya salió; el permalink es cosmético
        return f"post_id {post_id}"


def _prune_old_media(directory: Path, keep_days: int = MEDIA_RETENTION_DAYS) -> int:
    """Borra la media que IG/Threads ya consumió, y devuelve cuántos archivos sacó.

    Las APIs descargan el archivo al crear el contenedor y después sirven su
    propia copia, así que la URL de raw.githubusercontent solo hace falta unos
    minutos; guardar dos semanas es margen de sobra. Sin esto el árbol crece
    ~1,5 MB por día para siempre y cada corrida se lo baja entero.

    La fecha sale del nombre (feed-20260726-02.jpg) y no del mtime: en el runner
    todos los archivos quedan con la fecha del checkout. Nombre que no matchea,
    nombre que no se toca.
    """
    limite = (datetime.now(timezone.utc) - timedelta(days=keep_days)).date()
    borrados = 0
    for archivo in sorted(directory.glob("*")):
        if not archivo.is_file():
            continue
        m = re.search(r"(\d{8})", archivo.name)
        if not m:
            continue
        try:
            fecha = datetime.strptime(m.group(1), "%Y%m%d").date()
        except ValueError:
            continue
        if fecha < limite:
            archivo.unlink()
            borrados += 1
    return borrados


def _git_push_file(path: Path, message: str) -> bool:
    """Commitea y pushea un archivo desde el runner (usa las credenciales del checkout)."""
    import subprocess

    repo_root = BASE_DIR.parent
    ident = [
        "-c", "user.name=github-actions[bot]",
        "-c", "user.email=github-actions[bot]@users.noreply.github.com",
    ]
    try:
        borrados = _prune_old_media(path.parent)
        if borrados:
            print(f"[info] limpieza: {borrados} archivo(s) viejo(s) de {path.parent.name}")
        # -A sobre el directorio para que las bajas de la limpieza viajen en el
        # mismo commit que el archivo nuevo.
        subprocess.run(
            ["git", "-C", str(repo_root), "add", "-A", str(path.parent)], check=True
        )
        staged = subprocess.run(
            ["git", "-C", str(repo_root), "diff", "--cached", "--quiet"]
        )
        if staged.returncode == 0:
            return True  # el archivo ya está en el repo sin cambios
        subprocess.run(
            ["git", "-C", str(repo_root), *ident, "commit", "-m", message], check=True
        )
        subprocess.run(
            ["git", "-C", str(repo_root), "-c", "rebase.autoStash=true",
             "pull", "--rebase", "origin", "main"],
            check=True,
        )
        subprocess.run(["git", "-C", str(repo_root), "push", "origin", "main"], check=True)
        return True
    except subprocess.CalledProcessError as e:
        print(f"[warn] git push falló: {e}")
        # Un rebase a medias traba el "Guardar estado" del final de la corrida.
        subprocess.run(["git", "-C", str(repo_root), "rebase", "--abort"],
                       capture_output=True)
        return False


def publish_story(deal: dict, ig_user_id: str, ig_token: str, dry: bool) -> bool:
    """Genera la placa 9:16 (deja su URL en deal["story_url"]) y, solo si
    IG_STORY_AUTO=1, la publica como story. Por defecto NO la publica: la API
    no permite el sticker de link, así que el admin la sube a mano con el kit.
    Best-effort: nunca frena el bot."""
    if not deal.get("img") or marca_excluida(deal.get("title") or ""):
        return False
    try:
        from story import render_story  # requiere Pillow (instalado en el workflow)
    except ImportError:
        print("[warn] Pillow no disponible — salteo la story")
        return False

    req = urllib.request.Request(
        ig_image_url(deal["img"]), headers={"User-Agent": UA}
    )
    with urllib.request.urlopen(req, timeout=30) as resp:
        image_bytes = resp.read()

    fname = f"story-{datetime.now(timezone.utc).strftime('%Y%m%d-%H')}.jpg"
    out = BASE_DIR / "stories" / fname
    deal["sello_temporada"] = sello_temporada(deal["title"]).lstrip("🎁🎄 ").upper()
    render_story(deal, image_bytes, out)
    if dry:
        print(f"[DRY] story renderizada en {out}")
        return True

    if not _git_push_file(out, "bot: placa de story del día [skip ci]"):
        return False
    repo = os.getenv("GITHUB_REPOSITORY", "Raifelmolero/cazador-de-ofertas-ar")
    public_url = f"https://raw.githubusercontent.com/{repo}/main/bot/stories/{fname}"
    deal["story_url"] = public_url
    if os.getenv("IG_STORY_AUTO") != "1":
        return False
    time.sleep(5)  # margen para que raw.githubusercontent sirva el archivo

    container = ig_call(
        "POST",
        f"{ig_user_id}/media",
        {"media_type": "STORIES", "image_url": public_url, "access_token": ig_token},
    )
    for _ in range(10):
        status = ig_call(
            "GET", container["id"], {"fields": "status_code", "access_token": ig_token}
        )
        if status.get("status_code") == "FINISHED":
            break
        if status.get("status_code") == "ERROR":
            raise RuntimeError(f"IG story container en ERROR: {status}")
        time.sleep(5)
    ig_call(
        "POST",
        f"{ig_user_id}/media_publish",
        {"creation_id": container["id"], "access_token": ig_token},
    )
    return True


# ---------------------------------------------------------------- main

def es_candidata(d: dict, cfg: dict, posted: set) -> bool:
    """¿Se publica esta oferta? Las cargadas a mano (manual=True) las eligió el
    dueño: no se les exige el descuento ni el precio mínimo del config, pero
    siguen sin salir si ya se publicaron o si el historial las marca infladas."""
    if d["id"] in posted or d["inflada"]:
        return False
    if d.get("manual"):
        return True
    return d["discount"] >= cfg.get("min_discount", 25) and d["price_cur"] >= cfg.get("min_price", 10000)


REPUB_COOLDOWN_HORAS = 48   # una manual vigente vuelve a salir recién a las 48 h de su último post
REPUB_MAX_VECES = 2         # y como mucho 2 veces más (3 apariciones en Telegram en total)


def republicables(deals: list[dict], cfg: dict, posted: set, path: Path | None = None,
                  ahora: datetime | None = None) -> list[dict]:
    """Ofertas MANUALES vigentes ya publicadas que pueden volver a salir.
    Con el escaneo pausado las ofertas las carga el dueño a mano (~10-15 por
    día) y el bot publica 5 por corrida: sin re-publicación se agotan en 2
    corridas y el canal/web quedan vacíos el resto del día. Una manual vuelve
    cuando pasó el enfriamiento desde su último post en Telegram y no superó
    REPUB_MAX_VECES; la más vieja (más tiempo sin salir) va primero.
    Nunca republica las infladas ni las que el historial ya no respalda."""
    path = path or POSTS_LOG_PATH
    ahora = ahora or datetime.now(timezone.utc)
    ultimo: dict[str, datetime] = {}
    veces: dict[str, int] = {}
    if path.exists():
        for line in path.read_text(encoding="utf-8").splitlines():
            try:
                e = json.loads(line)
                if e.get("ch") != "telegram":
                    continue
                ts = datetime.fromisoformat(e["ts"])
            except (ValueError, KeyError):
                continue
            veces[e["id"]] = veces.get(e["id"], 0) + 1
            if e["id"] not in ultimo or ts > ultimo[e["id"]]:
                ultimo[e["id"]] = ts
    limite = timedelta(hours=REPUB_COOLDOWN_HORAS)
    out = []
    for d in deals:
        if not d.get("manual") or d.get("inflada") or d["id"] not in posted:
            continue
        if d["id"] not in ultimo or ahora - ultimo[d["id"]] < limite:
            continue
        if veces.get(d["id"], 0) > REPUB_MAX_VECES:   # 1 original + 2 repeticiones
            continue
        d["republicada"] = True
        out.append((ultimo[d["id"]], d))
    out.sort(key=lambda x: x[0])
    return [d for _, d in out]


def main() -> int:
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    cfg = load_config()
    if os.getenv("CHANNEL_OVERRIDE"):
        cfg["channel"] = os.getenv("CHANNEL_OVERRIDE")
    token = os.getenv("TELEGRAM_BOT_TOKEN", "")
    affiliate_id = os.getenv("ML_AFFILIATE_ID", "")
    dry = os.getenv("DRY_RUN", "0") == "1"

    if not token and not dry:
        print("[fatal] falta TELEGRAM_BOT_TOKEN")
        return 1
    if not affiliate_id:
        print("[warn] ML_AFFILIATE_ID vacío — links sin tracking de afiliado")

    # Etiquetas de atribución por canal (creadas en el Administrador de
    # etiquetas del panel de afiliados con estos nombres exactos).
    tool_tg = os.getenv("ML_WORD_TELEGRAM", "telegram")
    tool_ig = os.getenv("ML_WORD_IG", "instagram")
    tool_th = os.getenv("ML_WORD_THREADS", "threads")
    tool_fb = os.getenv("ML_WORD_FACEBOOK", "facebook")
    tool_wa = os.getenv("ML_WORD_WHATSAPP", "whatsapp")

    state = load_state()
    posted = set(state["posted_ids"])

    scrape = cfg.get("scrape_ml", True)
    deals = fetch_deals(
        pages=cfg.get("pages", 3),
        relampago_pages=cfg.get("relampago_pages", 0),
        categoria_pages=cfg.get("categoria_pages", 0),
        scrape=scrape,
    )
    print(f"[info] {len(deals)} ofertas únicas parseadas")

    history = load_price_history()
    paginas = paginas_existentes()  # antes de update_seguimiento: solo fichas ya publicadas
    annotate_price_history(deals, history)
    save_price_history(history)
    if n_testigo := update_testigo(deals, TESTIGO_PATH):
        print(f"[info] precio testigo Cyber: {n_testigo} productos")
    n_low = sum(d["hist_low"] for d in deals)
    n_inf = sum(d["inflada"] for d in deals)
    print(f"[info] historial: {len(history)} productos | {n_low} en mínimo | {n_inf} infladas")
    if deals:
        log_scan(len(deals), n_low, n_inf)

    # Una vez por día: aviso si las manuales se están por acabar, para que el
    # sitio no se vacíe de golpe (los crons llegan atrasados: se marca la fecha).
    if aviso := aviso_reponer_manuales():
        hoy_txt = datetime.now(timezone.utc).date().isoformat()
        marca = BASE_DIR / "state" / "aviso_manuales.txt"
        try:
            ya = marca.read_text(encoding="utf-8").strip() == hoy_txt
        except OSError:
            ya = False
        if dry or not ya:
            alert_admin(token, cfg["admin_chat"], aviso, dry)
            if not dry:
                marca.write_text(hoy_txt, encoding="utf-8")

    if scrape and len(deals) < 5:
        print(f"::warning::Cazador: {len(deals)} ofertas parseadas"
              + (" (ML anti-bot / scraper bloqueado)" if SCRAPE_BLOCKED else ""))
        if dry or should_send_scrape_alert():
            alert_admin(token, cfg["admin_chat"],
                        scrape_alert_text(SCRAPE_BLOCKED, len(deals)), dry)

    # Marcas que no se publican en ningún canal (HP/OMEN/Victus/Omnibook,
    # BGH/Likon, Vivobook): se sacan ANTES de armar el lote. La web sigue
    # igual (se arma con `deals`, no con el lote).
    candidates = [d for d in deals if es_candidata(d, cfg, posted) and not marca_excluida(d["title"])]
    # Ganancia esperada primero (ticket × comisión, con plus por mínimo
    # histórico y relámpago): pocas ventas grandes valen más que muchas chicas.
    candidates.sort(key=ganancia_esperada, reverse=True)
    # Misma publicación con otro ID (la soldadora salió 7 veces en 2 semanas):
    # se saltea si el título ya salió en 14 días o ya está en este lote.
    vistos = recent_title_keys()
    unicos = []
    for d in candidates:
        k = title_key(d["title"])
        if k not in vistos:
            vistos.add(k)
            unicos.append(d)
    candidates = unicos
    to_post = candidates[: cfg.get("max_posts", 5)]
    # Con el escaneo pausado y pocas nuevas, se completa la corrida con manuales
    # vigentes ya enfriadas (van al final: la estrella de IG sigue siendo nueva).
    if not scrape and len(to_post) < cfg.get("max_posts", 5):
        falta = cfg.get("max_posts", 5) - len(to_post)
        repub = sin_marcas_excluidas(republicables(deals, cfg, posted))[:falta]
        if repub:
            print(f"[info] re-publico {len(repub)} manuales vigentes (enfriamiento {REPUB_COOLDOWN_HORAS} h)")
        to_post += repub
    # Variedad en IG: la estrella (to_post[0]) no repite la familia del post
    # anterior ni pasa de 2 en las últimas 6 (1 si es notebook). Ticket alto
    # primero y 1 de cada ~5 de ticket bajo con buen descuento. Si el lote no
    # alcanza, sale del catálogo de la corrida (nuevas primero, después ya
    # publicadas; ganancia esperada).
    pool = sorted((d for d in deals if not d.get("inflada") and not marca_excluida(d["title"])),
                  key=lambda d: (d["id"] in posted, -ganancia_esperada(d)))
    to_post = elegir_estrella(to_post, categorias_recientes_ig(), pool, precios_recientes_ig())
    # Red final: nada de marcas excluidas en lo que se publica, venga de donde venga.
    to_post = sin_marcas_excluidas(to_post)

    # Las últimas ofertas del lote quedan EXCLUSIVAS del canal: no salen ni en
    # IG (que siempre usa to_post[0], el producto estrella) ni en la web. Es el
    # motivo concreto para sumarse al canal. Se persisten para que sigan fuera
    # de la web en corridas futuras (si no, reaparecerían al día siguiente).
    # SOLO_DATOS=1: corrida de la mañana que solo refresca precios y la web (no
    # publica en ningún canal, así que tampoco marca exclusivas del canal).
    solo_datos = os.getenv("SOLO_DATOS") == "1"
    # Con el escaneo pausado hay pocas ofertas (las cargó el dueño a mano) y
    # todas tienen que verse en la web: no se reservan exclusivas del canal.
    n_excl = 0 if (solo_datos or not scrape) else min(cfg.get("exclusive_posts", 0), max(0, len(to_post) - 1))
    for d in to_post[len(to_post) - n_excl:] if n_excl else []:
        d["canal_exclusiva"] = True  # marca para el caption y el filtro de la web
    exclusive_ids = set(state.get("exclusive_ids", []))
    exclusive_ids.update(d["id"] for d in to_post if d.get("canal_exclusiva"))
    state["exclusive_ids"] = list(exclusive_ids)
    print(
        f"[info] {len(candidates)} candidatas nuevas, publico {len(to_post)} "
        f"({n_excl} exclusivas del canal)"
    )

    if deals and os.getenv("SKIP_SITE_DATA") != "1":
        # Con el escaneo pausado todas las manuales se ven en la web: la marca
        # "exclusiva del canal" de corridas viejas no las esconde.
        # Escaneo pausado: TODAS las manuales van a la web. Los topes de
        # select_site_deals (150 + 300) eran para recortar ~1.500 escaneadas;
        # con carga a mano dejaban afuera ofertas ya elegidas (362 → 300, 19/10).
        write_site_data(deals_para_sitio(deals, scrape), affiliate_id,
                        exclusive_ids if scrape else set(), history,
                        mezclar=not scrape,
                        subieron=[d for d in deals if d.get("inflada")])
        update_seguimiento(deals, history, affiliate_id)
        if scrape:  # con el escaneo pausado hay pocas ofertas: la muestra de infladas queda como está
            try:  # best-effort: la muestra de infladas nunca frena la publicación
                write_infladas(deals)
            except Exception as e:  # noqa: BLE001
                print(f"[warn] infladas.json no se pudo escribir: {e}")

    if solo_datos:
        save_state(state)
        print("[info] SOLO_DATOS: precios y web actualizados, sin publicar")
        return 0

    hour_utc = datetime.now(timezone.utc).hour
    slot = run_slot(hour_utc)

    published_ids = []
    # Telegram: 1 por run (3 por día) desde el 20/10. Eran 15 por día para 4
    # suscriptores; el resto del lote igual sale en la web y en Facebook.
    tg_posts = to_post[: cfg.get("telegram_posts", len(to_post))]
    for i, deal in enumerate(tg_posts):
        # A la ficha de la web si existe (como IG/Threads); ML queda de 2º botón.
        link, ml_link = telegram_links(deal, affiliate_id, tool_tg, paginas)
        # Canal de WhatsApp: una sola mención por día, al pie del último post
        # del run de la noche.
        wa = slot == "night" and i == len(tg_posts) - 1
        if post_deal(token, cfg["channel"], deal, link, dry, whatsapp=wa, ml_link=ml_link):
            published_ids.append(deal["id"])
            log_post(deal, "telegram")
            time.sleep(2)

    state["posted_ids"] = state["posted_ids"] + [i for i in published_ids if i not in posted]  # las republicadas ya están
    save_state(state)

    # Instagram: post de feed + story en los runs de mediodía y tarde
    # (12/17hs ART). El run de la noche (21hs ART) ya no publica el reel solo
    # (ver bloque de abajo). Si hay credenciales de la API publica
    # solo; si no (o si falla), manda el kit manual.
    ig_slot = slot in ("midday", "evening")
    if (os.getenv("FORCE_IG_KIT") == "1" or ig_slot) and to_post:
        best = to_post[0]
        # A la ficha del sitio, no directo a ML (sticker de la story / kit).
        best_link = web_deal_url(best, "instagram", paginas)
        ig_user_id = os.getenv("IG_USER_ID", "")
        ig_token = os.getenv("IG_ACCESS_TOKEN", "")
        if ig_user_id and ig_token:
            try:
                permalink = ig_publish(best, ig_user_id, ig_token, dry)
                if permalink:
                    log_post(best, "ig")
                    alert_admin(
                        token,
                        cfg["admin_chat"],
                        f"✅ Publicado en Instagram: {best['title'][:60]}\n"
                        f"{permalink}\n\n"
                        f"🌐 La página de la bio ya tiene esta oferta "
                        f"(cazadordeofertas.com.ar se actualiza sola).\n\n"
                        f"💡 Tip: story con sticker de link directo al producto:\n"
                        f"{best_link}",
                        dry,
                    )
                else:
                    send_ig_kit(token, cfg["admin_chat"], best, best_link, dry)
            except Exception as e:  # noqa: BLE001 — IG caído no frena el bot
                print(f"[error] IG publish falló: {e}")
                alert_admin(
                    token,
                    cfg["admin_chat"],
                    f"⚠️ No pude publicar en Instagram ({str(e)[:150]}). "
                    f"Te mando el kit manual.",
                    dry,
                )
                send_ig_kit(token, cfg["admin_chat"], best, best_link, dry)
            try:
                if publish_story(best, ig_user_id, ig_token, dry):
                    log_post(best, "story")
                    destacado = sugerir_destacado(best["title"])
                    msg = "📱 Story del día publicada ✅"
                    if destacado:
                        msg += f"\n💡 Destacado sugerido: {destacado}"
                    alert_admin(token, cfg["admin_chat"], msg, dry)
            except Exception as e:  # noqa: BLE001 — la story es best-effort
                print(f"[warn] story falló: {e}")
                alert_admin(
                    token,
                    cfg["admin_chat"],
                    f"⚠️ La story de hoy no salió ({str(e)[:120]}). El post del feed sí está OK.",
                    dry,
                )
            # La API no pone stickers: el admin sube la story con los links.
            send_story_kit(
                token, cfg["admin_chat"],
                story_kit(best, affiliate_id, tool_ig, paginas, best.get("story_url")),
                best.get("story_url"), dry,
            )
        else:
            send_ig_kit(token, cfg["admin_chat"], best, best_link, dry)

    # Reel: YA NO sale solo en el run de la noche (24/11/2026: dos reels
    # salieron mal sin revisión). Solo con FORCE_REEL=1, que se prende a mano
    # desde workflow_dispatch; el cron nunca lo dispara.
    if reel_habilitado() and to_post:
        r_deal = to_post[0]
        r_user_id = os.getenv("IG_USER_ID", "")
        r_token = os.getenv("IG_ACCESS_TOKEN", "")
        if r_user_id and r_token:
            try:
                permalink, story_ok = publish_reel(r_deal, r_user_id, r_token, dry)
                if permalink:
                    log_post(r_deal, "reel")
                    msg = f"🎬 Reel publicado ✅\n{permalink}"
                    if story_ok:
                        log_post(r_deal, "story")
                        msg += "\n📱 También salió como story."
                        destacado = sugerir_destacado(r_deal["title"])
                        if destacado:
                            msg += f"\n💡 Destacado sugerido: {destacado}"
                    try:  # YouTube Shorts / TikTok: solo con credenciales cargadas
                        import shorts
                        extra = shorts.cross_post(
                            Path(r_deal["_reel_path"]), r_deal, site_url("youtube"),
                            {"youtube": canal_link(
                                r_deal, affiliate_id,
                                os.getenv("ML_WORD_YOUTUBE", "youtube"), "youtube", paginas)},
                            dry,
                        )
                        log_shorts(r_deal, extra)
                        # También al log de Actions: el error de YouTube/TikTok
                        # solo llegaba por Telegram privado y no se podía diagnosticar.
                        for linea in extra:
                            print(f"[info] shorts: {linea}")
                        if extra:
                            msg += "\n" + "\n".join(extra)
                    except Exception as e:  # noqa: BLE001 — jamás frena el resto
                        print(f"[warn] cross-post de shorts: {e}")
                    alert_admin(token, cfg["admin_chat"], msg, dry)
            except Exception as e:  # noqa: BLE001 — experimental, jamás frena el resto
                print(f"[error] reel falló: {e}")
                alert_admin(
                    token, cfg["admin_chat"], f"⚠️ El reel no salió ({str(e)[:150]}).", dry
                )

    # Threads: 3/día reutilizando los runs existentes.
    #   mediodía (15-17 UTC) y noche (0-2 UTC): post con placa
    #   tarde (20-22 UTC): post de solo texto conversacional (el algoritmo lo premia)
    # Best-effort total: nunca frena Telegram/IG, si falla solo avisa al admin.
    th_text_mode = slot == "evening" and os.getenv("FORCE_THREADS") != "1"
    if (os.getenv("FORCE_THREADS") == "1" or slot != "other") and to_post:
        threads_user_id = os.getenv("THREADS_USER_ID", "")
        threads_token = os.getenv("THREADS_ACCESS_TOKEN", "")
        if threads_user_id and threads_token:
            th_deal = to_post[0]
            # A la ficha del sitio con UTM, no directo a ML.
            th_link = web_deal_url(th_deal, "threads", paginas)
            try:
                permalink = publish_threads(
                    th_deal, th_link, threads_user_id, threads_token, dry,
                    text_only=th_text_mode,
                )
                if permalink:
                    log_post(th_deal, "threads_texto" if th_text_mode else "threads")
                    alert_admin(
                        token,
                        cfg["admin_chat"],
                        f"🧵 Publicado en Threads: {th_deal['title'][:60]}\n{permalink}",
                        dry,
                    )
            except Exception as e:  # noqa: BLE001 — Threads caído no frena el bot
                print(f"[warn] Threads publish falló: {e}")
                alert_admin(
                    token,
                    cfg["admin_chat"],
                    f"⚠️ No pude publicar en Threads ({str(e)[:150]}).",
                    dry,
                )

    # Facebook: los mejores del lote (to_post[:n], el 1º es el producto
    # estrella), cuantos_facebook() por run = 8 por día. Best-effort total:
    # nunca frena Telegram/IG/Threads, si falla solo avisa al admin. Sin
    # secrets seteados esto no hace nada — FORCE_FACEBOOK es solo para testear.
    n_fb = max(cuantos_facebook(slot), 1 if os.getenv("FORCE_FACEBOOK") == "1" else 0)
    fb_page_id = os.getenv("FB_PAGE_ID", "")
    fb_page_token = os.getenv("FB_PAGE_ACCESS_TOKEN", "")
    fb_publicados = []
    for n, fb_deal in enumerate(to_post[:n_fb] if fb_page_id and fb_page_token else []):
        fb_link = canal_link(fb_deal, affiliate_id, tool_fb, "facebook", paginas)
        try:
            permalink = publish_facebook(fb_deal, fb_link, fb_page_id, fb_page_token, dry,
                                         tag="fb" if n == 0 else f"fb{n + 1}")  # placa propia
            if permalink:
                log_post(fb_deal, "facebook")
                fb_publicados.append(fb_deal["id"])
                alert_admin(
                    token,
                    cfg["admin_chat"],
                    f"📘 Publicado en Facebook: {fb_deal['title'][:60]}\n{permalink}",
                    dry,
                )
        except Exception as e:  # noqa: BLE001 — Facebook caído no frena el bot
            print(f"[warn] Facebook publish falló: {e}")
            alert_admin(
                token,
                cfg["admin_chat"],
                f"⚠️ No pude publicar en Facebook ({str(e)[:150]}).",
                dry,
            )
    # Telegram ya no publica todo el lote: lo que salió solo en Facebook
    # también cuenta como publicado, así no se repite en el run siguiente.
    nuevos_fb = [i for i in fb_publicados if i not in state["posted_ids"]]
    if nuevos_fb:
        state["posted_ids"] = state["posted_ids"] + nuevos_fb
        save_state(state)

    # Canal de WhatsApp (sin API): 2 veces por día el admin recibe el texto
    # armado por privado para copiarlo y pegarlo en el canal.
    if (os.getenv("FORCE_WHATSAPP") == "1" or slot in ("midday", "night")) and to_post:
        alert_admin(
            token,
            cfg["admin_chat"],
            "📋 Para el canal de WhatsApp (copiá y pegá el mensaje de abajo):",
            dry,
        )
        kit = sin_marcas_excluidas(
            elegir_kit_wa(sin_marcas_excluidas(deals), to_post, recent_kit_ids()))
        alert_admin(token, cfg["admin_chat"], wa_kit(kit, affiliate_id, tool_wa, paginas), dry)
        if not dry:  # una entrada por oferta del kit (canal "whatsapp_kit")
            for d in kit:
                log_post(d, "whatsapp_kit")

    print(f"[done] publicadas {len(published_ids)} ofertas")
    return 0


if __name__ == "__main__":
    sys.exit(main())
