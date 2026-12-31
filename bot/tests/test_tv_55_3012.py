"""Guía «smart TV de 55» (30/12): ningún monto escrito a mano y los precios solo salen si son recientes."""
import re
from pathlib import Path

FRONT = Path(__file__).resolve().parents[2] / "frontend"


def test_sin_montos_a_mano_y_solo_precios_recientes():
    src = (FRONT / "lib" / "tv-55-vivo.ts").read_text(encoding="utf-8")
    assert not re.search(r"\$\d", src), "hay un monto escrito a mano"
    assert "const DIAS_MAX = 1" in src and "dias <= DIAS_MAX" in src
    guia = (FRONT / "lib" / "guias-tecno.ts").read_text(encoding="utf-8")
    bloque = guia.split("slug: 'smart-tv-55-pulgadas-cual-comprar',")[1].split("slug: 'que-aire-acondicionado-comprar'")[0]
    assert not re.search(r"\$\d{1,3}\.\d{3}", bloque), "la guía tiene montos fijos"


def test_la_guia_usa_el_bloque_vivo():
    pagina = (FRONT / "app" / "guias" / "[slug]" / "page.tsx").read_text(encoding="utf-8")
    assert "tv55(getProductos())" in pagina
