"""«En tendencia hoy» (17/12): JSON propio, reglas de precio/fecha/ocultamiento, link con etiqueta y excepción de marcas HP & co."""
import json
import re
import shutil
import subprocess
import sys
import unittest
from pathlib import Path

import pytest

RAIZ = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(RAIZ / "bot"))
from marcas import marca_excluida  # noqa: E402

FRONT = RAIZ / "frontend"
JSON_PATH = FRONT / "data" / "en-tendencia.json"
LISTA_TS = FRONT / "lib" / "lo-mas-vendido-lista.ts"
NODE = shutil.which("node")
PROHIBIDAS = re.compile(r"comisi[oó]n|afiliad|ranking|concurso|premio|sorteo|rally", re.I)


def leer(ruta):
    return (FRONT / ruta).read_text(encoding="utf-8")


def datos():
    return json.loads(JSON_PATH.read_text(encoding="utf-8"))


def sin_comentarios(src: str) -> str:
    src = re.sub(r"/\*.*?\*/", "", src, flags=re.S)
    return re.sub(r"(?m)^\s*//.*$|\s//\s.*$", "", src)


class TestJson(unittest.TestCase):
    def test_entre_6_y_8_con_campos_publicos(self):
        ps = datos()["productos"]
        self.assertTrue(6 <= len(ps) <= 8, len(ps))
        ids = [p["id"] for p in ps]
        self.assertEqual(len(ids), len(set(ids)))
        for p in ps:
            for k in ("id", "titulo", "categoria", "precio", "url", "leido_en", "orden", "imagen"):
                self.assertIn(k, p, p["id"])
            self.assertNotIn("comision_pct", p)
            self.assertGreater(p["precio"], 0)

    def test_links_sin_etiqueta_de_afiliado(self):
        for p in datos()["productos"]:
            self.assertTrue(p["url"].startswith("https://www.mercadolibre.com.ar/"), p["id"])
            self.assertNotIn("?", p["url"])
            self.assertNotIn("matt_", p["url"])

    def test_cada_precio_tiene_lectura_con_hora_argentina(self):
        for p in datos()["productos"]:
            self.assertRegex(p["leido_en"], r"^2026-12-17T\d\d:\d\d:\d\d-03:00$", p["id"])

    def test_textos_al_comprador_sin_palabras_prohibidas(self):
        for p in datos()["productos"]:
            self.assertIsNone(PROHIBIDAS.search(p["titulo"] + " " + p.get("nota", "")), p["id"])

    def test_no_hay_cupon_de_cuenta_ni_rotulos(self):
        for p in datos()["productos"]:
            self.assertNotRegex(p.get("nota", ""), r"(?i)lo viste|mejor precio|cup[oó]n")

    def test_solo_tienda_oficial_o_mercadolider(self):
        for p in datos()["productos"]:
            self.assertRegex(p.get("nota", ""), r"tienda oficial|MercadoL[ií]der", p["id"])

    def test_ninguna_marca_excluida(self):
        for p in datos()["productos"]:
            self.assertFalse(marca_excluida(p["titulo"]), p["id"])


class TestCodigo(unittest.TestCase):
    def test_carga_como_los_demas_json(self):
        src = leer("lib/en-tendencia.ts")
        self.assertIn("raw.githubusercontent.com/Raifelmolero/cazador-de-ofertas-ar/main/frontend/data/en-tendencia.json", src)
        self.assertIn("revalidate", src)
        self.assertIn("@/data/en-tendencia.json", src)  # respaldo del build

    def test_componente_usa_etiqueta_de_afiliado_y_fecha_hora(self):
        src = sin_comentarios(leer("components/EnTendencia.tsx"))
        self.assertIn("paginaProducto(", src)
        self.assertIn("textoVisto(", src)
        self.assertIn("sponsored", src)
        self.assertNotRegex(re.sub(r"(?m)^import .*$", "", src), r"(?i)comisi[oó]n|afiliad|ranking|concurso|premio")
        self.assertIn("min-w-0", src)  # sin scroll horizontal en 375 px

    def test_portada_lo_incluye_condicionado(self):
        src = leer("app/hoy/page.tsx")
        self.assertIn("cargarEnTendencia()", src)
        self.assertIn("{enTendencia && <EnTendencia", src)

    def test_sin_paginas_estaticas_nuevas_por_producto(self):
        self.assertFalse((FRONT / "app" / "en-tendencia").exists())
        self.assertNotIn("generateStaticParams", leer("lib/en-tendencia.ts") + leer("components/EnTendencia.tsx"))


def _node(js: str):
    codigo = f"import * as m from {json.dumps(LISTA_TS.as_uri())};\n{js}"
    r = subprocess.run([NODE, "--input-type=module", "-e", codigo], capture_output=True, text=True, encoding="utf-8", timeout=60)
    assert r.returncode == 0, r.stderr
    return json.loads(r.stdout.strip().splitlines()[-1])


@pytest.mark.skipif(NODE is None, reason="node no disponible")
class TestVigencia(unittest.TestCase):
    def _ids(self, ahora: str, productos=None):
        doc = {"actualizado": "2026-12-17T22:58:00-03:00", "productos": productos or datos()["productos"]}
        return _node(f"const r = m.tendenciaVigente({json.dumps(doc)}, new Date('{ahora}')); console.log(JSON.stringify(r && r.productos.map(p => p.id)));")

    def test_hoy_aparecen_todos(self):
        self.assertEqual(len(self._ids("2026-12-18T12:00:00-03:00")), len(datos()["productos"]))

    def test_precio_de_mas_de_7_dias_se_oculta_y_con_menos_de_3_no_hay_seccion(self):
        self.assertIsNone(self._ids("2026-12-30T12:00:00-03:00"))  # todo vencido
        ps = datos()["productos"]
        mezcla = [dict(p, leido_en="2026-12-01T10:00:00-03:00") if i < len(ps) - 2 else p for i, p in enumerate(ps)]
        self.assertIsNone(self._ids("2026-12-18T12:00:00-03:00", mezcla))  # quedan 2 vigentes
        mezcla3 = [dict(p, leido_en="2026-12-01T10:00:00-03:00") if i < len(ps) - 3 else p for i, p in enumerate(ps)]
        self.assertEqual(len(self._ids("2026-12-18T12:00:00-03:00", mezcla3)), 3)

    def test_sin_lectura_valida_se_oculta(self):
        ps = [{k: v for k, v in p.items() if k != "leido_en"} for p in datos()["productos"]]
        self.assertIsNone(self._ids("2026-12-18T12:00:00-03:00", ps))

    def test_formato_visto_el(self):
        r = _node("console.log(JSON.stringify(m.textoVisto('2026-12-17T22:56:38-03:00')));")
        self.assertEqual(r, "visto el 17/12 a las 22:56 en Mercado Libre")


@pytest.mark.skipif(NODE is None, reason="node no disponible")
class TestExcepcionMarcasHp(unittest.TestCase):
    """Excepción 17/12/2026: HP, Hewlett, Omen, Victus, Omnibook y Vivobook pueden aparecer. BGH y Likon siguen excluidas."""

    PERMITIDAS = ["Notebook HP 15 Ryzen 7", "HP Victus Gamer RTX 4050", "Notebook Hewlett Packard 14", "HP OMEN 16", "HP OmniBook 3", "ASUS Vivobook 15"]
    EXCLUIDAS = ["Aire BGH Silent Air 3000", "Smart TV Likon 50"]

    def test_bot_permite_hp_y_similares(self):
        for t in self.PERMITIDAS:
            self.assertFalse(marca_excluida(t), t)
        for t in self.EXCLUIDAS:
            self.assertTrue(marca_excluida(t), t)

    def test_validador_web_permite_hp_y_similares(self):
        base = dict(datos()["productos"][0])
        ps = [dict(base, id=f"MLA9{i:05d}", titulo=t, orden=10 + i) for i, t in enumerate(self.PERMITIDAS + self.EXCLUIDAS)]
        doc = {"actualizado": "2026-12-17T22:58:00-03:00", "productos": ps}
        r = _node(f"const r = m.validarLista({json.dumps(doc)}, new Date('2026-12-18T12:00:00-03:00')); console.log(JSON.stringify(r.productos.map(p => p.titulo)));")
        for t in self.PERMITIDAS:
            self.assertIn(t, r)
        for t in self.EXCLUIDAS:
            self.assertNotIn(t, r)

    def test_listas_de_marcas_del_sitio_solo_bgh_y_likon(self):
        for ruta, patron in (
            ("lib/prioridades.ts", r"const MARCAS_EXCLUIDAS = /([^/]+)/"),
            ("lib/cta-destacados.ts", r"export const MARCAS_EXCLUIDAS_CTA = /([^/]+)/"),
            ("lib/calc-ofertas.ts", r"export const MARCAS_EXCLUIDAS_CALC = /([^/]+)/"),
            ("lib/black-friday-landings.ts", r"export const MARCAS_PROHIBIDAS = /([^/]+)/"),
            ("lib/lo-mas-vendido-lista.ts", r"const MARCAS_EXCLUIDAS = /([^/]+)/"),
        ):
            m = re.search(patron, leer(ruta))
            self.assertIsNotNone(m, ruta)
            self.assertEqual(m.group(1), r"\b(bgh|likon)\b", ruta)
