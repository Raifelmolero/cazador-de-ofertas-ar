"""Mejoras del 29/11/2026 (rama mejoras-2911, encima de #108).

- calcml -> /pro detrás de un flag APAGADO por defecto (lib/pro.ts, NEXT_PUBLIC_PRO_EN_CALC).
- «actualizado hoy» / «actualizado el DD/MM» unificado en UltVerificacion (lib/actualizado.ts).
- Gancho de ids no efectivas en destacados (categorias-prioritarias.json, vacío).
- /hoy: guías /mejores de ticket alto (tecno, Navidad, verano) justo después de las vidrieras.
"""
import json
import os
import re
import shutil
import subprocess
import unittest
from pathlib import Path

FRONT = Path(__file__).resolve().parents[2] / "frontend"


def _leer(rel: str) -> str:
    return (FRONT / rel).read_text(encoding="utf-8")


class TestFlagPro(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.pro = _leer("lib/pro.ts")
        cls.calc = _leer("lib/calc-ofertas.ts")

    def test_flag_apagado_por_defecto_y_pack_sin_inventar(self):
        # Solo se prende con NEXT_PUBLIC_PRO_EN_CALC=1; sin la variable es false.
        self.assertIn("process.env.NEXT_PUBLIC_PRO_EN_CALC === '1'", self.pro)
        self.assertRegex(self.pro, r"MP_LINK_PACK = ''")
        self.assertRegex(self.pro, r"PRECIO_PACK: string \| null = null")

    def test_destino_calculadora_respeta_el_flag(self):
        fn = self.calc.split("export function destinoCalculadora")[1].split("\n}\n")[0]
        self.assertLess(fn.index("proEnCalculadoras()"), fn.index("rutaDestinoCalculadora"))
        self.assertIn("return '/pro'", fn)  # ON
        self.assertIn("desdeCalculadora(", fn)  # OFF: comportamiento de #108

    def test_consumo_no_usa_el_flag(self):
        consumo = self.calc.split("export function ctaConsumo")[1]
        self.assertNotIn("proEnCalculadoras", consumo)
        self.assertNotIn("destinoCalculadora", consumo)

    @unittest.skipUnless(shutil.which("node"), "hace falta node")
    def test_flag_on_y_off_en_runtime(self):
        expr = re.search(r"proEnCalculadoras = \(\): boolean => (.+)\n", self.pro).group(1)
        js = f"const f = () => {expr}; const r = [f()]; process.env.NEXT_PUBLIC_PRO_EN_CALC = '1'; r.push(f()); process.env.NEXT_PUBLIC_PRO_EN_CALC = '0'; r.push(f()); process.stdout.write(JSON.stringify(r))"
        res = subprocess.run(["node", "-e", js], capture_output=True, text=True, timeout=30, env={"PATH": "/usr/bin:/bin:/usr/local/bin", **{k: os.environ[k] for k in ("SystemRoot", "SYSTEMROOT", "WINDIR", "PATHEXT") if k in os.environ}})
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertEqual(json.loads(res.stdout), [False, True, False])


class TestActualizado(unittest.TestCase):
    def test_copy_unificado_y_sin_texto_viejo(self):
        src = _leer("components/PartesTarjeta.tsx")
        self.assertNotIn("últ. verificación", src)
        self.assertIn("<ActualizadoHoy", src)
        lib = _leer("lib/actualizado.ts")
        self.assertIn("'actualizado hoy'", lib)
        self.assertIn("`actualizado el ${m[3]}/${m[2]}`", lib)

    def test_hoy_se_decide_en_el_cliente_con_fecha_art(self):
        cli = _leer("components/ActualizadoHoy.tsx")
        self.assertTrue(cli.startswith("'use client'"))
        self.assertIn("useSyncExternalStore", cli)  # el HTML del servidor nunca dice «hoy» (build viejo)
        self.assertIn("America/Argentina/Buenos_Aires", _leer("lib/actualizado.ts"))

    @unittest.skipUnless(shutil.which("node"), "hace falta node")
    def test_leyenda(self):
        lib = _leer("lib/actualizado.ts")
        fn = re.search(r"export function leyendaActualizado\(.*?\n}\n", lib, re.S).group(0)
        fn = re.sub(r"\((fecha): string \| null \| undefined, hoy\?: string\): string \| null", r"(\1, hoy)", fn)
        fn = fn.replace("export function", "function")
        js = (fn + "; const c = [['2026-11-29', '2026-11-29'], ['2026-11-29T10:00:00', '2026-11-29'], ['2026-11-26', '2026-11-29'],"
              " ['2026-11-29', undefined], [null, '2026-11-29'], ['basura', '2026-11-29']];"
              "process.stdout.write(JSON.stringify(c.map(([f, h]) => leyendaActualizado(f, h))))")
        res = subprocess.run(["node", "-e", js], capture_output=True, text=True, timeout=30)
        self.assertEqual(res.returncode, 0, res.stderr)
        self.assertEqual(json.loads(res.stdout), [
            "actualizado hoy", "actualizado hoy", "actualizado el 26/11", "actualizado el 29/11", None, None])


class TestNoEfectivas(unittest.TestCase):
    def test_gancho_existe_y_arranca_vacio(self):
        datos = json.loads(_leer("data/categorias-prioritarias.json"))
        self.assertEqual(datos["no_efectivas_ids"], [])
        prio = _leer("lib/prioridades.ts")
        self.assertIn("esNoEfectiva(o.id_ml)", prio)
        self.assertIn("export const esNoEfectiva", prio)

    def test_marcas_excluidas_no_se_mezclan_con_no_efectivas(self):
        datos = json.loads(_leer("data/categorias-prioritarias.json"))
        txt = json.dumps(datos["no_efectivas_ids"]).lower()
        for marca in ("vivobook", "hp", "omen"):
            self.assertNotIn(marca, txt)


class TestHoyGuiasTicketAlto(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        src = _leer("app/hoy/page.tsx")
        cls.jsx = src[src.index("  return (\n    <main"):]

    def test_bloque_arriba_y_sin_duplicar_verano(self):
        self.assertEqual(self.jsx.count("<EnlacesVerano"), 1)
        guias = self.jsx.index('data-seccion="guias_ticket_alto_home"')
        self.assertLess(self.jsx.index('id="tecno-hoy"'), guias)
        for despues in ('id="top5-hoy"', 'id="mezcla-tendencias-hoy"', 'id="ticket-alto-hoy"'):
            self.assertLess(guias, self.jsx.index(despues), despues)
        for slug in ("mejores-notebooks", "mejores-celulares", "mejores-smart-tv", "regalos-de-navidad"):
            self.assertIn(slug, self.jsx)

    def test_slugs_existen_como_comparativas(self):
        comp = _leer("lib/comparativas.ts")
        for slug in ("mejores-notebooks", "mejores-celulares", "mejores-smart-tv", "regalos-de-navidad"):
            self.assertIn(f"slug: '{slug}'", comp)

    def test_home_de_calculadoraml_sin_vidriera_nueva(self):
        self.assertNotIn("guias_ticket_alto_home", _leer("app/page.tsx"))


if __name__ == "__main__":
    unittest.main()
