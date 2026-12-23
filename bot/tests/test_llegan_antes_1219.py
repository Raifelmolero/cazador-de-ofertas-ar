"""«Llegan antes del 24» (19/12): solo ticket alto con oferta verificada, FULL y entrega leída el mismo día; se oculta solo."""
import json
import re
import shutil
import subprocess
import unittest
from pathlib import Path

import pytest

RAIZ = Path(__file__).resolve().parents[2]
FRONT = RAIZ / "frontend"
JSON_PATH = FRONT / "data" / "llegan-antes-del-24.json"
LISTA_TS = FRONT / "lib" / "lo-mas-vendido-lista.ts"
NODE = shutil.which("node")
PROHIBIDAS = re.compile(r"comisi[oó]n|afiliad|ranking|concurso|premio|sorteo|rally|cup[oó]n|mejor precio|lo viste", re.I)


def leer(ruta):
    return (FRONT / ruta).read_text(encoding="utf-8")


def datos():
    return json.loads(JSON_PATH.read_text(encoding="utf-8"))


def _hoy():
    """Día (AAAA-MM-DD) en que se leyeron los productos: el archivo rota con commits `datos:`."""
    return datos()["productos"][0]["leido_en"][:10]


def _manana():
    import datetime as _d
    return (_d.date.fromisoformat(_hoy()) + _d.timedelta(days=1)).isoformat()


class TestJson(unittest.TestCase):
    def test_campos_y_reglas_de_cada_producto(self):
        ps = datos()["productos"]
        self.assertGreaterEqual(len(ps), 2)
        self.assertLessEqual(len(ps), 6)
        ids = [p["id"] for p in ps]
        self.assertEqual(len(ids), len(set(ids)))
        for p in ps:
            for k in ("id", "titulo", "categoria", "precio", "precio_tachado", "full", "entrega", "url", "imagen", "leido_en", "orden"):
                self.assertIn(k, p, p["id"])
            self.assertIs(p["full"], True, p["id"])
            self.assertGreaterEqual(p["precio"], 1_500_000, p["id"])
            self.assertGreater(p["precio_tachado"], p["precio"], p["id"])
            self.assertRegex(p["leido_en"], r"^2026-12-(19|20|21|22|23)T\d\d:\d\d:\d\d-03:00$", p["id"])
            self.assertNotIn("comision_pct", p)

    def test_links_sin_etiqueta_y_textos_limpios(self):
        for p in datos()["productos"]:
            self.assertTrue(p["url"].startswith("https://www.mercadolibre.com.ar/"), p["id"])
            self.assertNotIn("?", p["url"])
            self.assertIsNone(PROHIBIDAS.search(p["titulo"] + " " + p["entrega"] + " " + p.get("nota", "")), p["id"])


class TestCodigo(unittest.TestCase):
    def test_componente_usa_afiliado_fecha_hora_y_sin_estaticas(self):
        c = leer("components/LleganAntes.tsx")
        self.assertIn("paginaML", c)
        self.assertIn("sponsored", c)
        self.assertIn("textoVisto", c)
        self.assertIn("Llegan antes del 24", c)
        self.assertNotIn("generateStaticParams", c + leer("lib/llegan-antes.ts"))
        self.assertFalse((FRONT / "app" / "llegan-antes").exists())

    def test_portada_ya_no_muestra_llegan_antes(self):
        # 23/12 20:30: retirada de /hoy (las fichas ya decían «sábado»); la portada se regenera cada hora (ISR)
        h = leer("app/hoy/page.tsx")
        self.assertNotIn("cargarLleganAntes", h)
        self.assertNotIn("<LleganAntes", h)
        self.assertIn("export const revalidate = 3600", h)


def _node(js: str):
    codigo = f"import * as m from {json.dumps(LISTA_TS.as_uri())};\n{js}"
    r = subprocess.run([NODE, "--input-type=module", "-e", codigo], capture_output=True, text=True, encoding="utf-8", timeout=60)
    assert r.returncode == 0, r.stderr
    return json.loads(r.stdout.strip().splitlines()[-1])


@pytest.mark.skipif(NODE is None, reason="node no disponible")
class TestVigencia(unittest.TestCase):
    def _ids(self, ahora: str, productos=None):
        doc = {"actualizado": f"{_hoy()}T12:00:00-03:00", "productos": productos or datos()["productos"]}
        return _node(f"const r = m.lleganAntesVigente({json.dumps(doc)}, new Date('{ahora}')); console.log(JSON.stringify(r && r.productos.map(p => p.id)));")

    def test_hoy_aparecen_todos(self):
        self.assertEqual(len(self._ids(f"{_hoy()}T20:00:00-03:00")), len(datos()["productos"]))

    def test_al_dia_siguiente_la_entrega_ya_no_vale_y_se_oculta(self):
        self.assertIsNone(self._ids(f"{_manana()}T09:00:00-03:00"))

    def test_desde_el_24_no_aparece(self):
        ps = [dict(p, leido_en="2026-12-24T09:00:00-03:00") for p in datos()["productos"]]
        self.assertIsNone(self._ids("2026-12-24T10:00:00-03:00", ps))

    def test_sin_full_o_sin_tachado_o_barato_se_descarta(self):
        ps = datos()["productos"]
        sin_full = [dict(p, full=False) for p in ps]
        self.assertIsNone(self._ids(f"{_hoy()}T20:00:00-03:00", sin_full))
        sin_tachado = [{k: v for k, v in p.items() if k != "precio_tachado"} for p in ps]
        self.assertIsNone(self._ids(f"{_hoy()}T20:00:00-03:00", sin_tachado))
        baratos = [dict(p, precio=900_000, precio_tachado=1_200_000) for p in ps]
        self.assertIsNone(self._ids(f"{_hoy()}T20:00:00-03:00", baratos))

    def test_con_menos_de_dos_no_hay_seccion(self):
        ps = datos()["productos"]
        self.assertIsNone(self._ids(f"{_hoy()}T20:00:00-03:00", ps[:1]))


def test_retirado_oculta_la_lista():
    lib = LISTA_TS.read_text(encoding="utf-8")
    assert "raw.retirado === true" in lib
