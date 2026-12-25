"""Carrusel de categorías del celular en /hoy (24/12/2026)."""
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2] / "frontend"


def test_carrusel_tiene_las_10_categorias_y_esta_en_hoy():
    c = (RAIZ / "components" / "CarruselCategorias.tsx").read_text(encoding="utf8")
    for n in ["Más vendidos", "Precio histórico más bajo", "Notebooks", "Celulares", "Consolas", "TVs", "Reyes", "Hogar", "Herramientas", "Verano"]:
        assert f"nombre: '{n}'" in c, n
    assert "snap-x" in c and "setInterval" not in c  # se desliza con el dedo, no gira solo
    assert "CarruselCategorias" in (RAIZ / "app" / "hoy" / "page.tsx").read_text(encoding="utf8")
