"""Links a mano nuevos (31/12): se suman por id sin pisar los que ya están."""
import json
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(RAIZ / "tools"))
from sumar_links_nuevos import leer, sumar


def test_lee_id_o_direccion_y_rechaza_lo_demas():
    links, errores = leer("# nota\nMLA1000000001 https://meli.la/2abcDEF\n\n"
                          "https://articulo.mercadolibre.com.ar/MLA-1000000002-_JM https://meli.la/1zz9QQ\n"
                          "MLA1000000003 https://bit.ly/abc\n")
    assert links == {"MLA1000000001": "https://meli.la/2abcDEF", "MLA1000000002": "https://meli.la/1zz9QQ"}
    assert len(errores) == 1


def test_suma_sin_borrar_y_recupera_el_nombre_guardado():
    actual = [{"id": "MLA1000000001", "nombre": "A", "url": "u1", "link": "https://meli.la/aaaa1"}]
    guardado = [{"id": "MLA1000000002", "nombre": "B", "url": "u2", "link": "https://meli.la/bbbb2"}]
    todos = sumar(actual, guardado, {"MLA1000000002": "https://meli.la/cccc3"})
    assert todos == actual + [{"id": "MLA1000000002", "nombre": "B", "url": "u2", "link": "https://meli.la/cccc3"}]


def test_la_web_no_usa_los_links_de_la_extension():
    for archivo in ("lib/links-oficiales.ts", "components/PortadaAMano.tsx"):
        fuente = (RAIZ / "frontend" / archivo).read_text(encoding="utf-8")
        assert "links-extension" not in fuente
    mano = json.loads((RAIZ / "frontend" / "data" / "links-manuales.json").read_text(encoding="utf-8"))["productos"]
    assert mano
