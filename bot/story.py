"""
Genera la imagen 9:16 de la story diaria de Instagram (requiere Pillow).

Diseño: fondo oscuro, tarjeta blanca con la foto del producto, badge de % OFF,
título, precio anterior tachado, precio actual grande y banner con la dirección de la web.
"""

import io
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps

W, H = 1080, 1920
BG = (15, 15, 19)
AMBER = (255, 199, 0)
WHITE = (255, 255, 255)
GRAY = (168, 168, 176)
BLACK = (12, 12, 14)
STAMP_RED = (206, 43, 43)
RIBBON_GREEN = (0, 143, 107)  # cinta de regalo: contrasta con ámbar/rojo

# Don Ofertín (mascota): poses recortadas por tools/recortar_personaje.py.
PERSONAJE_DIR = Path(__file__).resolve().parent / "assets" / "personaje"
PRECIO_TICKET_ALTO = 300_000


def pose_personaje(deal: dict) -> str:
    """Qué pose de Don Ofertín acompaña la oferta (assets/personaje/<pose>.png)."""
    if deal.get("hist_low"):
        return "festejando"
    if deal.get("relampago"):
        return "corriendo"
    if deal.get("sello_temporada"):
        return "enamorado"  # regalo de fecha comercial (Día de la Madre, Navidad...)
    if deal.get("price_cur", 0) >= PRECIO_TICKET_ALTO:
        return "atrapando"
    if deal.get("discount", 0) >= 45:
        return "lupa"  # descuento grande: "lo miré con lupa, es real"
    # Resto: alterna por producto para que las placas no salgan todas iguales.
    return "binoculares" if sum(map(ord, str(deal.get("id", "")))) % 2 else "pulgar"


def _pegar_personaje(img: Image.Image, pose: str, box: tuple[int, int, int, int]) -> bool:
    """Pega la pose recortada dentro de box (x0, y0, x1, y1), apoyada abajo a
    la izquierda. Si falta el PNG no hace nada (la placa sale como antes)."""
    path = PERSONAJE_DIR / f"{pose}.png"
    if not path.exists():
        return False
    pj = Image.open(path).convert("RGBA")
    x0, y0, x1, y1 = box
    pj = ImageOps.contain(pj, (x1 - x0, y1 - y0))
    img.paste(pj, (x0, y1 - pj.height), pj)
    return True

_BOLD_FONTS = [
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    "C:/Windows/Fonts/arialbd.ttf",
]
_REG_FONTS = [
    "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    "C:/Windows/Fonts/arial.ttf",
]


def _font(size: int, bold: bool = True) -> ImageFont.FreeTypeFont:
    for path in _BOLD_FONTS if bold else _REG_FONTS:
        try:
            return ImageFont.truetype(path, size)
        except OSError:
            continue
    return ImageFont.load_default(size)


def _fmt(n: int) -> str:
    return f"${n:,.0f}".replace(",", ".")


def _wrap(draw: ImageDraw.ImageDraw, text: str, font, max_w: int, max_lines: int = 2):
    words, lines, cur = text.split(), [], ""
    for i, w in enumerate(words):
        cand = (cur + " " + w).strip()
        if draw.textlength(cand, font=font) <= max_w:
            cur = cand
        else:
            lines.append(cur)
            cur = w
            if len(lines) == max_lines:
                lines[-1] = lines[-1].rstrip(" .,") + "…"
                return lines
    if cur:
        lines.append(cur)
    return lines[:max_lines]


def _stamp_cazado(img: Image.Image, center: tuple[int, int], scale: float = 1.0) -> None:
    """Sello tipo goma "CAZADO" rotado, pisando la esquina de la tarjeta."""
    f = _font(int(58 * scale))
    tmp = ImageDraw.Draw(Image.new("RGBA", (10, 10)))
    tw = int(tmp.textlength("CAZADO", font=f))
    pad_x, pad_y = int(28 * scale), int(16 * scale)
    w, h = tw + pad_x * 2, int(58 * scale) + pad_y * 2
    layer = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    ld = ImageDraw.Draw(layer)
    ink = STAMP_RED + (235,)
    ld.rounded_rectangle([0, 0, w - 1, h - 1], radius=int(12 * scale), outline=ink, width=int(6 * scale))
    ld.text((w // 2, h // 2 + 1), "CAZADO", font=f, fill=ink, anchor="mm")
    layer = layer.rotate(11, expand=True, resample=Image.BICUBIC)
    img.paste(layer, (center[0] - layer.width // 2, center[1] - layer.height // 2), layer)


def _ribbon_temporada(d: ImageDraw.ImageDraw, cx: int, cy: int, text: str, font_size: int = 34) -> int:
    """Cinta de regalo de temporada (texto en mayúsculas, SIN emoji — las
    fuentes locales no lo renderizan). Devuelve el alto en px que ocupó."""
    if not text:
        return 0
    f = _font(font_size)
    tw = d.textlength(text, font=f)
    pad_x, pad_y = 28, 12
    w, h = tw + pad_x * 2, font_size + pad_y * 2
    x0 = cx - w / 2
    y0 = cy - h / 2
    d.rounded_rectangle([x0, y0, x0 + w, y0 + h], radius=10, fill=RIBBON_GREEN)
    d.text((cx, cy + 1), text, font=f, fill=WHITE, anchor="mm")
    return int(h)


def render_feed(deal: dict, image_bytes: bytes, out_path: str | Path) -> Path:
    """Placa 4:5 (1080x1350) para el post del feed."""
    FW, FH = 1080, 1350
    img = Image.new("RGB", (FW, FH), BG)
    d = ImageDraw.Draw(img)

    d.text((FW // 2, 78), "CAZADOR DE OFERTAS AR", font=_font(40), fill=AMBER, anchor="mm")
    d.text((FW // 2, 128), "ofertas verificadas de MercadoLibre", font=_font(27, bold=False), fill=GRAY, anchor="mm")

    sello = (deal.get("sello_temporada") or "").strip()
    card_top = 175
    card_w = 760
    ribbon_h = 0
    if sello:
        # la cinta reemplaza el espacio que la tarjeta cede (achicada), sin
        # mover título/precio/banner de sus coordenadas de siempre
        ribbon_h = 54
        card_w -= ribbon_h
    card = Image.new("RGB", (card_w, card_w), WHITE)
    prod = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    prod = ImageOps.contain(prod, (card_w - 80, card_w - 80))
    card.paste(prod, ((card_w - prod.width) // 2, (card_w - prod.height) // 2))
    mask = Image.new("L", (card_w, card_w), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, card_w, card_w], radius=42, fill=255)
    card_left = (FW - card_w) // 2
    card_bottom = card_top + card_w
    img.paste(card, (card_left, card_top), mask)

    # Sin descuento declarado (discount 0) no hay cartel «-X%»: regla del sitio
    # de no mostrar porcentajes que no sean reales.
    if deal.get("discount"):
        badge_f = _font(56)
        badge_txt = f"-{deal['discount']}%"
        tw = d.textlength(badge_txt, font=badge_f)
        bx1, byc = card_left + card_w + 25, 205
        bx0 = bx1 - tw - 66
        d.rounded_rectangle([bx0, byc - 50, bx1, byc + 50], radius=38, fill=AMBER)
        d.rounded_rectangle([bx0, byc - 50, bx1, byc + 50], radius=38, outline=BG, width=6)
        d.text(((bx0 + bx1) // 2, byc + 2), badge_txt, font=badge_f, fill=BLACK, anchor="mm")

    # Don Ofertín abajo a la izquierda, pisando la esquina de la tarjeta; el
    # sello pasa a la derecha para no taparlo.
    con_personaje = _pegar_personaje(
        img, pose_personaje(deal), (0, card_bottom - 300, 300, card_bottom + 25)
    )
    sello_x = card_left + card_w - 160 if con_personaje else card_left + 160
    _stamp_cazado(img, (sello_x, card_bottom - 35), 0.95)

    if sello:
        _ribbon_temporada(d, FW // 2, card_bottom + ribbon_h // 2, sello, font_size=30)

    title_f = _font(44)
    y = 995
    for line in _wrap(d, deal["title"], title_f, 940):
        d.text((FW // 2, y), line, font=title_f, fill=WHITE, anchor="mm")
        y += 58

    prev_f = _font(40, bold=False)
    py = 1128
    if deal.get("price_prev") and deal["price_prev"] > deal["price_cur"]:
        prev_txt = f"Antes {_fmt(deal['price_prev'])}"
        pw = d.textlength(prev_txt, font=prev_f)
        d.text((FW // 2, py), prev_txt, font=prev_f, fill=GRAY, anchor="mm")
        d.line([(FW - pw) // 2 - 8, py, (FW + pw) // 2 + 8, py], fill=GRAY, width=4)
    elif deal.get("nota_placa"):
        # p. ej. «Visto el 19/12 a las 08:45 · puede cambiar»
        d.text((FW // 2, py), deal["nota_placa"], font=_font(34, bold=False), fill=GRAY, anchor="mm")

    d.text((FW // 2, 1210), _fmt(deal["price_cur"]), font=_font(92), fill=AMBER, anchor="mm")

    d.rectangle([0, 1276, FW, 1350], fill=AMBER)
    banner_f = _font(40)
    banner_txt = "cazadordeofertas.com.ar/ig"
    tw = d.textlength(banner_txt, font=banner_f)
    cx = FW // 2
    d.text((cx, 1312), banner_txt, font=banner_f, fill=BLACK, anchor="mm")

    out_path = Path(out_path)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    img.save(out_path, "JPEG", quality=90)
    return out_path


def render_story(deal: dict, image_bytes: bytes, out_path: str | Path) -> Path:
    img = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(img)

    # marca arriba
    d.text((W // 2, 115), "CAZADOR DE OFERTAS AR", font=_font(46), fill=AMBER, anchor="mm")
    d.text((W // 2, 172), "ofertas verificadas de MercadoLibre", font=_font(30, bold=False), fill=GRAY, anchor="mm")

    # tarjeta blanca con la foto
    sello = (deal.get("sello_temporada") or "").strip()
    card_top = 235
    card_w = 880
    ribbon_h = 0
    if sello:
        ribbon_h = 64
        card_w -= ribbon_h  # la cinta ocupa el espacio que la tarjeta cede
    card = Image.new("RGB", (card_w, card_w), WHITE)
    prod = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    prod = ImageOps.contain(prod, (card_w - 90, card_w - 90))
    card.paste(prod, ((card_w - prod.width) // 2, (card_w - prod.height) // 2))
    mask = Image.new("L", (card_w, card_w), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, card_w, card_w], radius=48, fill=255)
    card_left = (W - card_w) // 2
    card_bottom = card_top + card_w
    img.paste(card, (card_left, card_top), mask)

    # badge % OFF pisando la esquina superior derecha de la tarjeta
    badge_f = _font(66)
    badge_txt = f"-{deal['discount']}%"
    tw = d.textlength(badge_txt, font=badge_f)
    bx1, byc = card_left + card_w + 25, 268
    bx0 = bx1 - tw - 78
    d.rounded_rectangle([bx0, byc - 58, bx1, byc + 58], radius=44, fill=AMBER)
    d.rounded_rectangle([bx0, byc - 58, bx1, byc + 58], radius=44, outline=BG, width=6)
    d.text(((bx0 + bx1) // 2, byc + 2), badge_txt, font=badge_f, fill=BLACK, anchor="mm")

    # Don Ofertín abajo a la izquierda; el sello CAZADO pasa a la derecha
    con_personaje = _pegar_personaje(
        img, pose_personaje(deal), (0, card_bottom - 360, 350, card_bottom + 30)
    )
    sello_x = card_left + card_w - 210 if con_personaje else card_left + 210
    _stamp_cazado(img, (sello_x, card_bottom - 35), 1.1)

    if sello:
        _ribbon_temporada(d, W // 2, card_bottom + ribbon_h // 2, sello, font_size=34)

    # título (máx. 2 líneas)
    title_f = _font(50)
    y = 1210
    for line in _wrap(d, deal["title"], title_f, 960):
        d.text((W // 2, y), line, font=title_f, fill=WHITE, anchor="mm")
        y += 66

    # precio anterior tachado
    prev_f = _font(46, bold=False)
    prev_txt = f"Antes {_fmt(deal['price_prev'])}"
    pw = d.textlength(prev_txt, font=prev_f)
    py = 1392
    d.text((W // 2, py), prev_txt, font=prev_f, fill=GRAY, anchor="mm")
    d.line([(W - pw) // 2 - 8, py, (W + pw) // 2 + 8, py], fill=GRAY, width=5)

    # precio actual grande
    d.text((W // 2, 1505), _fmt(deal["price_cur"]), font=_font(112), fill=AMBER, anchor="mm")
    ahorro = deal["price_prev"] - deal["price_cur"]
    d.text((W // 2, 1608), f"Te ahorrás {_fmt(ahorro)}", font=_font(42, bold=False), fill=WHITE, anchor="mm")

    # banner con la dirección de la web
    d.rectangle([0, 1690, W, 1836], fill=AMBER)
    banner_f = _font(56)
    banner_txt = "cazadordeofertas.com.ar/ig"
    tw = d.textlength(banner_txt, font=banner_f)
    cx = W // 2
    d.text((cx, 1763), banner_txt, font=banner_f, fill=BLACK, anchor="mm")

    d.text((W // 2, 1878), "@elcazadordeofertas.ar", font=_font(34, bold=False), fill=GRAY, anchor="mm")

    out_path = Path(out_path)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    img.save(out_path, "JPEG", quality=90)
    return out_path
