"""Links de Mercado Libre que salen del bot: SOLO los del generador de Afiliados (meli.la).

No se arma ningún link con parámetros a mano (Afiliados ML, 18/12/2026). Si el producto no tiene
link generado (ni reemplazo de búsqueda), no hay link de ML: quien llama manda a la web propia."""
import json
import re
from functools import lru_cache
from pathlib import Path

RUTA = Path(__file__).resolve().parent.parent / "frontend" / "data" / "links-oficiales.json"
_RE_OFICIAL = re.compile(r"^https://meli\.la/[A-Za-z0-9]{4,20}$")
_RE_ID = re.compile(r"MLA[U]?-?\d{5,14}")


@lru_cache(maxsize=1)
def _mapa() -> dict[str, str]:
    d = json.loads(RUTA.read_text(encoding="utf-8"))
    mapa = {**d.get("reemplazos", {}), **d.get("links", {})}
    return {i: l for i, l in mapa.items() if _RE_OFICIAL.match(l)}


def link_ml(url: str) -> str | None:
    """Link del generador para esa publicación, o None."""
    if _RE_OFICIAL.match(url or ""):
        return url
    m = _RE_ID.search(url or "")
    return _mapa().get(m.group(0).replace("-", "")) if m else None
