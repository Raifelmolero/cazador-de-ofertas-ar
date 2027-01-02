"""Guía de celulares por presupuesto (28/12): ningún monto a mano y los precios solo salen si son recientes."""
import re
from pathlib import Path

FRONT = Path(__file__).resolve().parents[2] / "frontend"


def test_sin_montos_a_mano_y_solo_precios_recientes():
    src = (FRONT / "lib" / "celulares-presupuesto-vivo.ts").read_text(encoding="utf-8")
    assert not re.search(r"\$\d", src), "hay un monto escrito a mano"
    assert "const DIAS_MAX = 1" in src and "dias <= DIAS_MAX" in src


def test_la_guia_usa_el_bloque_vivo():
    pagina = (FRONT / "app" / "guias" / "[slug]" / "page.tsx").read_text(encoding="utf-8")
    assert "celularesPresupuesto(getProductos())" in pagina
    guias = (FRONT / "lib" / "guias-tecno-caros.ts").read_text(encoding="utf-8")
    assert "slug: 'que-celular-comprar-segun-presupuesto-diciembre-2026'" in guias
