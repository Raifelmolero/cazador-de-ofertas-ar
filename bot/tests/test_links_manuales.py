"""Cargador de los links que Raifel genera A MANO en el generador de Afiliados (28/12/2026)."""
import sys
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "tools"))
from cargar_links_manuales import leer

BLOQUE = "{n}) {nombre}\nhttps://articulo.mercadolibre.com.ar/MLA-{id}-_JM\nLINK: {link}\n\n"


def texto(*links):
    return "Instrucciones: pegá cada link.\n\n" + "".join(
        BLOQUE.format(n=i + 1, nombre=f"Producto {i + 1}", id=1000000000 + i, link=l) for i, l in enumerate(links))


def test_solo_carga_los_completados():
    productos, errores = leer(texto("https://meli.la/2abcDEF", "", "  https://meli.la/1zz9QQ  "))
    assert errores == []
    assert productos == [
        {"id": "MLA1000000000", "nombre": "Producto 1",
         "url": "https://articulo.mercadolibre.com.ar/MLA-1000000000-_JM", "link": "https://meli.la/2abcDEF"},
        {"id": "MLA1000000002", "nombre": "Producto 3",
         "url": "https://articulo.mercadolibre.com.ar/MLA-1000000002-_JM", "link": "https://meli.la/1zz9QQ"},
    ]


@pytest.mark.parametrize("malo", ["https://mercadolibre.com.ar/x", "meli.la/abcd12", "https://bit.ly/abc123"])
def test_rechaza_lo_que_no_es_meli_la(malo):
    productos, errores = leer(texto(malo))
    assert productos == [] and len(errores) == 1


def test_rechaza_el_mismo_link_en_dos_productos():
    productos, errores = leer(texto("https://meli.la/2abcDEF", "https://meli.la/2abcDEF"))
    assert len(productos) == 1 and len(errores) == 1


def test_acepta_el_link_pegado_en_el_renglon_de_abajo():
    """Desde el celular suele quedar en la línea siguiente a LINK:; no hay que perderlo en silencio."""
    productos, errores = leer(texto("\nhttps://meli.la/2abcDEF", ""))
    assert errores == [] and [p["link"] for p in productos] == ["https://meli.la/2abcDEF"]
