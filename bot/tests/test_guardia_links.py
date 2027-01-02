"""Guardia antes del deploy: solo links del generador (28/12/2026)."""
import sys
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "tools"))
from guardia_links import problemas

APROBADOS = {"https://meli.la/2abcDEF"}


@pytest.mark.parametrize("malo", [
    "https://www.mercadolibre.com.ar/p/MLA1?matt_word=web&matt_tool=37267219",
    "return `${url}?matt_word=${etiqueta}&matt_tool=37267219`",
    "https://meli.la/NoEsta1",
    "https://bit.ly/abc123",
    "https://mercadolibre.com/sec/1abc2d",
])
def test_falla(malo):
    assert problemas(f"link: {malo}", APROBADOS)


@pytest.mark.parametrize("bueno", [
    "https://meli.la/2abcDEF",
    "https://www.mercadolibre.com.ar/p/MLA1",
    "url.searchParams.delete('matt_word')",
    "// antes: ?matt_word=web&matt_tool=1",
    r"const RE = /^https:\/\/meli\.la\/[A-Za-z0-9]{4,20}$/",
])
def test_pasa(bueno):
    assert problemas(bueno, APROBADOS) == []
