"""«Regalos caros para Reyes» (23/12, desde el 25/12): datos con precio público, sin palabras prohibidas, y portada enganchada."""
import json
import re
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]
FRONT = RAIZ / "frontend"
PROHIBIDAS = re.compile(r"comisi[oó]n|afiliad|ranking|concurso|premio|sorteo|rally|cup[oó]n|mejor precio|lo viste", re.I)


def datos():
    return json.loads((FRONT / "data" / "reyes-caros.json").read_text(encoding="utf-8"))


def test_productos_validos():
    ps = datos()["productos"]
    assert len(ps) >= 3
    ids = [p["id"] for p in ps]
    assert len(ids) == len(set(ids))
    for p in ps:
        assert re.fullmatch(r"MLA[U]?\d+", p["id"])
        assert p["precio"] >= 800_000
        assert p["url"].startswith("https://www.mercadolibre.com.ar/")
        assert p["leido_en"].startswith("2026-12-")
        if "precio_tachado" in p:
            assert p["precio_tachado"] > p["precio"]


def test_sin_palabras_prohibidas():
    d = datos()
    textos = [d["_nota"]] + [p.get("titulo", "") + " " + p.get("nota", "") for p in d["productos"]]
    for t in textos:
        # la _nota interna puede nombrar «Mejor precio»/cupones para prohibirlos; el texto al comprador no
        if t is d["_nota"]:
            continue
        assert not PROHIBIDAS.search(t), t


def test_portada_engancha_reyes_y_componente_sin_afiliado():
    page = (FRONT / "app" / "hoy" / "page.tsx").read_text(encoding="utf-8")
    assert "cargarReyes" in page and "<RegalosReyes" in page
    comp = (FRONT / "components" / "RegalosReyes.tsx").read_text(encoding="utf-8")
    assert not re.search(r"comisi[oó]n|afiliad|rally|concurso|premio", comp, re.I)
    lib = (FRONT / "lib" / "lo-mas-vendido-lista.ts").read_text(encoding="utf-8")
    assert "INICIO_REYES = '2026-12-25'" in lib and "FIN_LLEGAN_ANTES = '2026-12-24'" in lib
