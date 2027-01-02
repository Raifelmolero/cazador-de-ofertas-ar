"""2/1/2027: una ficha sin link propio siempre muestra algo para comprar, y /mejor no recomienda reacondicionados."""
import re
from pathlib import Path

FRONT = Path(__file__).resolve().parents[2] / "frontend"


def leer(ruta):
    return (FRONT / ruta).read_text(encoding="utf-8")


def test_ficha_sin_link_lleva_a_los_que_se_pueden_comprar():
    pagina = leer("app/precio/[slug]/page.tsx")
    assert "alternativasConLink(s.id, s.titulo, hoy" in pagina
    assert 'id="parecidos"' in pagina
    for seccion in ("precio_foto", "precio_titulo", "precio_cabecera", "precio_sello"):
        assert f"tieneLink ? '{seccion}' : '{seccion}_parecidos'" in pagina


def test_alternativas_solo_con_link_generado_a_mano():
    codigo = leer("lib/alternativas.ts")
    assert "conOficial(o.url_producto) !== SIN_LINK" in codigo
    assert "matt_tool" not in codigo


def test_mejor_no_recomienda_reacondicionados():
    for lib in ("lib/presupuesto.ts", "lib/guias-equipos.ts", "lib/vs.ts"):
        assert "esUsadoPorUrl(e.id)" in leer(lib)
    patron = re.compile(r"reacondicionad|refurbished|-usad[oa]s?[-/]", re.I)
    assert patron.search("notebook-hp-elitebook-840-g7-16gb-reacondicionado/up/MLAU5822915864")
    assert not patron.search("notebook-lenovo-ideapad-slim-3/p/MLA70394812")
