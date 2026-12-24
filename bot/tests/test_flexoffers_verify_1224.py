"""Verificación de FlexOffers: la meta tag sale del layout raíz (metadata.other), así que está en todas las páginas."""
from pathlib import Path

LAYOUT = Path(__file__).resolve().parents[2] / "frontend" / "app" / "layout.tsx"


def test_meta_fo_verify_en_el_layout_raiz():
    s = LAYOUT.read_text(encoding="utf-8")
    assert "'fo-verify': '6608fc9d-0789-4eb5-8360-505c97a50ce3'" in s
