"""
Post especial manual — para eventos: Mundial, Hot Sale, Black Friday, etc.

Se dispara con workflow_dispatch (special_post.yml) pasando DEAL_JSON:
{
  "id": "MLA...", "title": "...", "url": "https://...",
  "price_prev": 123, "price_cur": 99, "discount": 20, "img": "https://...",
  "caption_ig": "texto para IG",
  "caption_th": "texto para Threads con {link} donde va el link de afiliado",
  "nota_placa": "opcional: línea chica de la placa cuando no hay precio anterior",
  "solo_ig": true   (opcional: no publica en Threads)
}
Links (19/12/2026): SOLO se publican productos con link OFICIAL del generador de ML
(meli.la, frontend/data/links-oficiales.json). El script reemplaza «{link}» por ese
link y NUNCA arma uno con matt_word/matt_tool. Producto sin link oficial = se rechaza.
Threads queda apagado salvo que el workflow reciba con_threads=true (CON_THREADS=1).
Sin credenciales de IG, el dry-run igual renderiza la placa (PLACA_OUT_DIR, por defecto bot/feed).
Con discount 0 y price_prev 0 la placa sale sin cartel «-X%» ni «Antes».

En ambas captions "{link}" se reemplaza por el link con tracking de afiliado.
Publica en IG + Threads (best-effort cada uno) y avisa al admin por Telegram.
"""

import json
import os
import re
import sys
from pathlib import Path

from cazador_bot import (
    BASE_DIR,
    alert_admin,
    ig_publish,
    load_config,
    publish_threads,
    sello_temporada,
)
from marcas import chequear_publicable

LINKS_OFICIALES_PATH = Path(__file__).resolve().parent.parent / "frontend" / "data" / "links-oficiales.json"
_RE_OFICIAL = re.compile(r"^https://meli\.la/[A-Za-z0-9]{4,20}$")
_RE_ID = re.compile(r"MLA[U]?\d{5,14}")
_PROHIBIDO_PLACA = re.compile(r"comisi[oó]n|afiliad|mejor precio", re.I)


def cargar_links_oficiales(path: Path | None = None) -> dict[str, str]:
    """id de publicación -> link meli.la del generador oficial de ML."""
    d = json.loads((path or LINKS_OFICIALES_PATH).read_text(encoding="utf-8"))
    return {i: l for i, l in d.get("links", {}).items() if _RE_OFICIAL.match(l)}


def link_oficial_del_deal(data: dict, oficiales: dict[str, str] | None = None) -> str:
    """Devuelve el link oficial (meli.la) del deal o levanta ValueError (no se publica).

    Rechaza: producto sin link oficial, un `link_oficial` que no coincide con el
    registrado, y captions con matt_word/matt_tool pegados a mano."""
    oficiales = cargar_links_oficiales() if oficiales is None else oficiales
    m = _RE_ID.search(str(data.get("id") or "")) or _RE_ID.search(str(data.get("url") or ""))
    pid = m.group(0) if m else ""
    link = oficiales.get(pid)
    if not link:
        raise ValueError(
            f"sin link oficial de ML para {pid or data.get('id')!r}: no se publica "
            "(no se arman links con matt_word/matt_tool a mano)"
        )
    if data.get("link_oficial") and data["link_oficial"] != link:
        raise ValueError(f"link_oficial no coincide con links-oficiales.json para {pid}: no se publica")
    for campo in ("caption_ig", "caption_th", "url", "link_oficial"):
        if re.search(r"matt_(word|tool)", str(data.get(campo) or "")):
            raise ValueError(f"{campo} trae un link armado a mano (matt_word/matt_tool): no se publica")
    texto_placa = f"{data.get('title') or ''} {data.get('nota_placa') or ''}"
    if _PROHIBIDO_PLACA.search(texto_placa):
        raise ValueError("la placa no puede decir comisión/afiliado/«Mejor precio»")
    return link


def renderizar_placa(deal: dict, out_dir: Path) -> Path | None:
    """Placa 4:5 sin tocar IG (sirve para dry-run sin credenciales)."""
    import urllib.request

    from cazador_bot import UA, ig_image_url
    from story import render_feed

    req = urllib.request.Request(ig_image_url(deal["img"]), headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=30) as resp:
        img = resp.read()
    deal = dict(deal, sello_temporada=sello_temporada(deal["title"]).lstrip("🎁🎄 ").upper())
    out = Path(out_dir) / f"placa-{deal['id']}.jpg"
    out.parent.mkdir(parents=True, exist_ok=True)
    return render_feed(deal, img, out)


def main() -> int:
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    if os.getenv("DEAL_JSON_FILE"):
        data = json.loads(Path(os.environ["DEAL_JSON_FILE"]).read_text(encoding="utf-8"))
    else:
        data = json.loads(os.environ["DEAL_JSON"])
    dry = os.getenv("DRY_RUN", "0") == "1"
    cfg = load_config()
    token = os.getenv("TELEGRAM_BOT_TOKEN", "")

    deal = {k: data[k] for k in ("id", "title", "url", "price_prev", "price_cur", "discount", "img")}
    if data.get("nota_placa"):
        deal["nota_placa"] = data["nota_placa"]  # línea chica de la placa (fecha y hora de lectura)
    # Threads apagado por defecto: solo con CON_THREADS=1 (input con_threads del workflow).
    solo_ig = bool(data.get("solo_ig")) or os.getenv("CON_THREADS", "0") != "1"
    try:
        chequear_publicable(deal["title"], f"{data.get('caption_ig') or ''} {data.get('caption_th') or ''}")
        link = link_oficial_del_deal(data)
    except ValueError as e:
        print(f"[RECHAZADO] {e}")
        return 2
    caption_ig = (data.get("caption_ig") or "").replace("{link}", link) or None
    caption_th = (data.get("caption_th") or "").replace("{link}", link) or None

    results = []

    ig_user_id = os.getenv("IG_USER_ID", "")
    ig_token = os.getenv("IG_ACCESS_TOKEN", "")
    if ig_user_id and ig_token:
        try:
            permalink = ig_publish(deal, ig_user_id, ig_token, dry, caption=caption_ig, tag=data.get("tag") or "esp")
            results.append(f"IG ✅ {permalink}")
        except Exception as e:  # noqa: BLE001 — que un canal no frene al otro
            print(f"[error] IG especial falló: {e}")
            results.append(f"IG ❌ {str(e)[:150]}")
    elif dry:
        out = renderizar_placa(deal, Path(os.getenv("PLACA_OUT_DIR") or BASE_DIR / "feed"))
        print(f"[DRY] sin credenciales de IG: placa en {out}\n{caption_ig}")
        results.append(f"IG 🧪 dry-run sin credenciales (placa {out})")
    else:
        results.append("IG ⏭ sin credenciales")

    threads_user_id = os.getenv("THREADS_USER_ID", "")
    threads_token = os.getenv("THREADS_ACCESS_TOKEN", "")
    if solo_ig:
        results.append("Threads ⏭ apagado (con_threads=false o solo_ig)")
    elif threads_user_id and threads_token:
        try:
            permalink = publish_threads(
                deal, link, threads_user_id, threads_token, dry,
                caption=caption_th, tag="esp-th",
            )
            results.append(f"Threads ✅ {permalink}")
        except Exception as e:  # noqa: BLE001
            print(f"[error] Threads especial falló: {e}")
            results.append(f"Threads ❌ {str(e)[:150]}")
    else:
        results.append("Threads ⏭ sin credenciales")

    summary = "🎯 Post especial:\n" + "\n".join(results)
    alert_admin(token, cfg["admin_chat"], summary, dry)
    print(summary)
    return 0


if __name__ == "__main__":
    sys.exit(main())
