"""«Cupones de Mercado Libre hoy»: solo cupones confirmados HOY (hora argentina) en ML.

Cubre la lógica pura (frontend/lib/cuponesCore.ts, corrida con node si está
disponible), el JSON de datos y las reglas de texto al comprador.
"""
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
FRONT = RAIZ / "frontend"
CORE = FRONT / "lib" / "cuponesCore.ts"
LIB = (FRONT / "lib" / "cupones.ts").read_text(encoding="utf-8")
COMP = (FRONT / "components" / "CuponesHoy.tsx").read_text(encoding="utf-8")
CORE_TXT = CORE.read_text(encoding="utf-8")
PAGINA = (FRONT / "app" / "cupones-mercado-libre" / "page.tsx").read_text(encoding="utf-8")
JSON_PATH = FRONT / "data" / "cupones-del-dia.json"

NODE = shutil.which("node")


def _sin_comentarios(src: str) -> str:
    src = re.sub(r"/\*.*?\*/", "", src, flags=re.S)
    return re.sub(r"(?m)^\s*//.*$|\s//\s.*$", "", src)


def _correr_node(js: str):
    """Ejecuta `js` como módulo con `core` importado de cuponesCore.ts; devuelve el JSON impreso."""
    codigo = f"import * as core from {json.dumps(CORE.as_uri())};\n{js}"
    r = subprocess.run(
        [NODE, "--input-type=module", "-e", codigo],
        capture_output=True, text=True, encoding="utf-8", timeout=60,
    )
    assert r.returncode == 0, r.stderr
    return json.loads(r.stdout.strip().splitlines()[-1])


@pytest.mark.skipif(NODE is None, reason="node no disponible")
class TestLogicaConfirmadoHoy(unittest.TestCase):
    # «Ahora» fijo: 13/12/2026 15:00 hora Argentina (UTC-3) = 18:00 UTC
    AHORA = "2026-12-13T18:00:00Z"

    def _ids(self, cupones):
        js = (
            f"const c = {json.dumps(cupones)};"
            f"console.log(JSON.stringify(core.cuponesConfirmadosHoy(new Date('{self.AHORA}'), c).map(x => x.codigo)));"
        )
        return _correr_node(js)

    def _c(self, codigo, **kw):
        base = {"codigo": codigo, "descuento": 1000, "minimo": 10000, "hasta": "2026-12-13T23:59:00-03:00"}
        base.update(kw)
        return base

    def test_sin_confirmado_no_cuenta(self):
        self.assertEqual(self._ids([self._c("SINCONF")]), [])

    def test_confirmado_ayer_no_cuenta(self):
        self.assertEqual(self._ids([self._c("AYER", confirmado="2026-12-12")]), [])

    def test_confirmado_hoy_y_vencido_no_cuenta(self):
        self.assertEqual(
            self._ids([self._c("VENCIDO", confirmado="2026-12-13", hasta="2026-12-13T12:00:00-03:00")]), []
        )

    def test_confirmado_hoy_y_vigente_si_cuenta(self):
        self.assertEqual(self._ids([self._c("HOYOK", confirmado="2026-12-13")]), ["HOYOK"])

    def test_dia_es_el_argentino_no_el_utc(self):
        # 01:00 UTC del 14/12 = 22:00 del 13/12 en Argentina: «hoy» sigue siendo el 13
        js = (
            "const c=[{codigo:'NOCHE',descuento:1,minimo:1,hasta:'2026-12-14T23:59:00-03:00',confirmado:'2026-12-13'}];"
            "const d=new Date('2026-12-14T01:00:00Z');"
            "console.log(JSON.stringify({hoy:core.hoyAR(d),n:core.cuponesConfirmadosHoy(d,c).length}));"
        )
        self.assertEqual(_correr_node(js), {"hoy": "2026-12-13", "n": 1})

    def test_validador_descarta_lo_invalido(self):
        malos = [
            {"codigo": "ab", "descuento": 1, "minimo": 1, "hasta": "2026-12-13T23:59:00-03:00"},  # código corto
            {"codigo": "mal codigo", "descuento": 1, "minimo": 1, "hasta": "2026-12-13T23:59:00-03:00"},
            {"codigo": "OKOK", "descuento": "1000", "minimo": 1, "hasta": "2026-12-13T23:59:00-03:00"},  # string
            {"codigo": "OKOK", "descuento": None, "minimo": 1, "hasta": "2026-12-13T23:59:00-03:00"},
            {"codigo": "OKOK", "descuento": 1, "minimo": 1, "hasta": "no-es-fecha"},
            {"codigo": "OKOK", "descuento": 1, "minimo": 1, "hasta": "2026-12-13T23:59:00-03:00", "link": "https://evil.com/x"},
            {"codigo": "OKOK", "descuento": 1, "minimo": 1, "hasta": "2026-12-13T23:59:00-03:00", "link": "https://mercadolibre.com.ar.evil.com/"},
            {"codigo": "OKOK", "descuento": 1, "minimo": 1, "hasta": "2026-12-13T23:59:00-03:00", "link": "http://www.mercadolibre.com.ar/x"},
            {"codigo": "OKOK", "descuento": 1, "minimo": 1, "hasta": "2026-12-13T23:59:00-03:00", "confirmado": "13/12/2026"},
            {"codigo": "OKOK", "descuento": 1, "minimo": 1, "hasta": "2026-12-13T23:59:00-03:00", "confirmadoHora": "25:99"},
            "texto",
            None,
        ]
        buenos = [
            {"codigo": "BUENO_1", "descuento": 1, "minimo": 1, "hasta": "2026-12-13T23:59:00-03:00",
             "link": "https://www.mercadolibre.com.ar/cupones", "confirmado": "2026-12-13", "confirmadoHora": "09:07"},
        ]
        js = (
            f"const m = {json.dumps(malos)}; const b = {json.dumps(buenos)};"
            "console.log(JSON.stringify({malos: core.validarListaCupones({cupones: m}).length,"
            " buenos: core.validarListaCupones({cupones: b}).length,"
            " raiz: core.validarListaCupones([1,2]), sin: core.validarListaCupones({}),"
            " txt: core.textoConfirmado(b[0])}));"
        )
        r = _correr_node(js)
        self.assertEqual(r["malos"], 0)
        self.assertEqual(r["buenos"], 1)
        self.assertIsNone(r["raiz"])
        self.assertIsNone(r["sin"])
        self.assertEqual(r["txt"], "Confirmado en Mercado Libre el 13/12 a las 09:07")

    def test_json_real_se_valida_y_no_muestra_nada_sin_confirmado(self):
        js = (
            f"const raw = {JSON_PATH.read_text(encoding='utf-8')};"
            "const l = core.validarListaCupones(raw);"
            "console.log(JSON.stringify({n: l.length, total: raw.cupones.length,"
            " hoy: core.cuponesConfirmadosHoy(new Date(), l).length}));"
        )
        r = _correr_node(js)
        self.assertEqual(r["n"], r["total"])  # todos los del JSON pasan el validador
        self.assertEqual(r["hoy"], 0)  # ninguno trae `confirmado` = hoy


class TestJsonDeDatos(unittest.TestCase):
    def setUp(self):
        self.datos = json.loads(JSON_PATH.read_text(encoding="utf-8"))

    def test_json_valido_y_forma(self):
        self.assertIsInstance(self.datos["cupones"], list)
        for c in self.datos["cupones"]:
            self.assertRegex(c["codigo"], r"^[A-Z0-9_-]{3,30}$")
            for k in ("descuento", "minimo"):
                self.assertIsInstance(c[k], (int, float))
                self.assertGreater(c[k], 0)
            self.assertRegex(c["hasta"], r"^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}")
            if "confirmado" in c:
                self.assertRegex(c["confirmado"], r"^\d{4}-\d{2}-\d{2}$")
            if "confirmadoHora" in c:
                self.assertRegex(c["confirmadoHora"], r"^([01]\d|2[0-3]):[0-5]\d$")
            if "link" in c:
                self.assertRegex(c["link"], r"^https://([a-z0-9-]+\.)*mercadolibre\.com\.ar(/|$)")

    def test_nota_documenta_confirmado(self):
        self.assertIn("confirmado", self.datos["_nota"])

    def test_textos_al_comprador_sin_palabra_afiliado_ni_rally(self):
        # Solo los campos que se muestran al comprador (la _nota es interna).
        for c in self.datos["cupones"]:
            for k in ("condiciones", "campania"):
                v = c.get(k, "").lower()
                for palabra in ("afiliad", "rally", "sorteo", "premio", "concurso"):
                    self.assertNotIn(palabra, v, f"{c['codigo']}.{k}")

    def test_sin_marcas_excluidas_en_los_cupones(self):
        from marcas import marca_excluida

        for c in self.datos["cupones"]:
            for k in ("codigo", "condiciones", "campania"):
                self.assertFalse(marca_excluida(c.get(k, "")), f"{c['codigo']}.{k}")


class TestTextosAlComprador(unittest.TestCase):
    def test_componente_sin_afiliado_rally_premio_ni_marcas(self):
        from marcas import marca_excluida

        texto = _sin_comentarios(COMP)
        # lo que se ve (JSX y strings), sin los imports/identificadores técnicos
        visible = re.sub(r"(?m)^import .*$", "", texto)
        visible = visible.replace("paginaML", "")
        for palabra in ("afiliad", "rally", "sorteo", "premio", "concurso"):
            self.assertNotIn(palabra, visible.lower())
        self.assertFalse(marca_excluida(visible))

    def test_core_sin_palabras_prohibidas(self):
        texto = _sin_comentarios(CORE_TXT).lower()
        for palabra in ("afiliad", "rally", "sorteo", "premio", "concurso"):
            self.assertNotIn(palabra, texto)

    def test_estado_vacio_honesto_y_link_oficial(self):
        self.assertIn("Hoy todavía no confirmamos ningún cupón en Mercado Libre", COMP)
        self.assertIn("https://www.mercadolibre.com.ar/cupones", COMP)

    def test_links_siempre_con_etiqueta_de_afiliado_y_sponsored(self):
        self.assertIn("paginaML(c.link)", COMP)
        self.assertIn("paginaML(CUPONES_OFICIAL)", COMP)
        self.assertEqual(COMP.count('rel="sponsored nofollow noopener"'), COMP.count("href={paginaML("))
        self.assertNotIn("dangerouslySetInnerHTML", COMP)

    def test_fetch_desde_repo_publico_y_validacion(self):
        self.assertIn(
            "https://raw.githubusercontent.com/Raifelmolero/cazador-de-ofertas-ar/main/frontend/data/cupones-del-dia.json",
            COMP,
        )
        self.assertIn("validarListaCupones(raw)", COMP)
        self.assertIn("cuponesConfirmadosHoy(ahora, todos)", COMP)

    def test_pagina_usa_el_componente_y_titulo_generico(self):
        self.assertIn("<CuponesHoy inicial={cupones}", PAGINA)
        self.assertIn("cuponesConfirmadosHoy()", PAGINA)
        self.assertIn("const TITULO = 'Cupones de Mercado Libre hoy", PAGINA)

    def test_otros_consumidores_siguen_igual(self):
        self.assertIn("export function cuponesVigentes", LIB)
        self.assertIn("export function cyberExtendido", LIB)


if __name__ == "__main__":
    unittest.main()
