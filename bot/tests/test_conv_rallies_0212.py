"""Conversión para el deploy del 2/12/2026: CTA de /precio, banner de Navidad en /hoy y rallies.

lib/rallies-navidad.ts es un módulo puro: se transpila con el TypeScript del frontend y se corre en
node con fechas fijas en hora argentina. El resto son chequeos sobre el código fuente.
"""
import json
import re
import shutil
import subprocess
import unittest
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]
FRONT = RAIZ / "frontend"
TS = FRONT / "node_modules" / "typescript"
RALLIES = FRONT / "lib" / "rallies-navidad.ts"
HAY_NODE = bool(shutil.which("node")) and TS.exists()

_NODE = r"""
const ts = require(process.argv[1]);
const fs = require('fs');
const js = ts.transpileModule(fs.readFileSync(process.argv[2], 'utf8'),
  { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText;
const m = { exports: {} };
new Function('module', 'exports', js)(m, m.exports);
const R = m.exports;
const out = {};
for (const i of JSON.parse(process.argv[3])) out[i] = R.ralliesVigentes(new Date(i)).map(r => r.id);
out.rallies = R.RALLIES;
console.log(JSON.stringify(out));
"""

INSTANTES = {
    "2026-12-02T12:00:00-03:00": [],
    "2026-12-02T23:59:59-03:00": [],
    "2026-12-03T00:00:00-03:00": ["loreal-navidad"],
    "2026-12-04T12:00:00-03:00": ["loreal-navidad"],
    "2026-12-05T00:00:00-03:00": ["loreal-navidad", "nintendo-switch-navidad"],
    "2026-12-12T23:59:00-03:00": ["loreal-navidad", "nintendo-switch-navidad"],
    "2026-12-13T00:00:00-03:00": ["nintendo-switch-navidad"],
    "2026-12-19T23:59:00-03:00": ["nintendo-switch-navidad"],
    "2026-12-20T00:00:00-03:00": [],
}

# Texto nuevo: sin porcentaje, cupón, mínimo histórico ni marcas excluidas.
PROHIBIDO = re.compile(r"%|cup[oó]n|m[ií]nimo hist[oó]rico|\bhp\b|omen|victus|omnibook|\bbgh\b|vivobook|likon", re.I)


def leer(ruta):
    return (FRONT / ruta).read_text(encoding="utf-8")


def slugs_manuales():
    return set(re.findall(r"slug:\s*'([^']+)'", leer("lib/seguidos-manuales.ts")))


def slugs_guias():
    fuentes = leer("lib/guias-diciembre-2026.ts") + leer("lib/guias-long-tail.ts") + leer("lib/guias.ts")
    return set(re.findall(r"slug:\s*'([^']+)'", fuentes))


def sin_comentarios(texto):
    return re.sub(r"^\s*//.*$", "", texto, flags=re.M)


class TestCtaPrecio(unittest.TestCase):
    def test_ficha_con_y_sin_precio(self):
        p = leer("app/precio/[slug]/page.tsx")
        self.assertIn("Ver en Mercado Libre", p)
        self.assertIn("Ver precio en Mercado Libre", p)
        self.assertEqual(p.count("min-h-[52px]"), 2)
        self.assertEqual(p.count("<NavInferior"), 2)
        # La ficha sin precio pasa texto y NO un precio a la barra fija.
        sin = re.search(r"<NavInferior[^\n]*texto: 'Ver precio en Mercado Libre'[^\n]*/>", p)
        self.assertTrue(sin)
        self.assertNotIn("precio:", sin.group(0))

    def test_barra_fija_mobile(self):
        n = leer("components/NavInferior.tsx")
        self.assertIn("sm:hidden fixed", n)
        # 1/1: el botón va en su fila, a todo el ancho; al costado el aviso no entraba.
        self.assertIn("w-full !flex-nowrap", n)
        self.assertIn("cta.url !== SIN_LINK", n)
        self.assertNotIn("scroll", n)  # fija desde el primer paint, no se esconde


class TestBanner(unittest.TestCase):
    def test_hoy_usa_banner_y_la_calculadora_no(self):
        self.assertIn("<EnlaceNavidad", leer("app/hoy/page.tsx"))
        self.assertNotIn("EnlaceNavidad", leer("app/page.tsx"))

    def test_banner_enlaza_regalos_y_guias(self):
        b = leer("components/EnlaceNavidad.tsx")
        self.assertIn('href="/regalos-navidad"', b)
        self.assertIn("Regalos de Navidad", b)
        guias = slugs_guias()
        for slug in ("regalos-de-navidad-por-presupuesto", "mejores-regalos-tech-para-navidad-2026"):
            self.assertIn(f"/guias/{slug}", b)
            self.assertIn(slug, guias)

    def test_guias_enlazadas_existen(self):
        guias = slugs_guias()
        fuente = leer("components/EnlaceNavidad.tsx") + leer("app/regalos-navidad/page.tsx")
        for slug in re.findall(r"/guias/([a-z0-9-]+)", fuente):
            self.assertIn(slug, guias)


@unittest.skipUnless(HAY_NODE, "falta node o typescript")
class TestRallies(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        r = subprocess.run(
            ["node", "-e", _NODE, str(TS / "lib" / "typescript.js"), str(RALLIES), json.dumps(list(INSTANTES))],
            capture_output=True, text=True, timeout=60,
        )
        assert r.returncode == 0, r.stderr
        cls.out = json.loads(r.stdout)

    def test_ventanas(self):
        for instante, esperado in INSTANTES.items():
            self.assertEqual(self.out[instante], esperado, instante)

    def test_slugs_existen(self):
        existentes = slugs_manuales()
        total = 0
        for r in self.out["rallies"]:
            for f in r["fichas"]:
                total += 1
                self.assertIn(f["slug"], existentes, f["slug"])
        self.assertEqual(total, 21)  # 13/12: Nintendo solo Switch 2 y Switch OLED

    def test_nintendo_sin_inventos(self):
        nint = {f["slug"] for r in self.out["rallies"] if r["id"] == "nintendo-switch-navidad" for f in r["fichas"]}
        self.assertEqual(len(nint), 8)
        self.assertIn("consola-nintendo-switch-2-juego-descargable-mario-kart-world-mla80242025", nint)
        self.assertFalse([s for s in nint if "ocarina" in s or "joy-con" in s])

    def test_textos_sin_prohibidos_ni_montos(self):
        for r in self.out["rallies"]:
            texto = " ".join([r["titulo"], r["intro"]] + [f["nombre"] for f in r["fichas"]])
            self.assertIsNone(PROHIBIDO.search(texto), texto)
            self.assertNotIn("$", texto)


class TestRegalosNavidadPagina(unittest.TestCase):
    def test_seccion_rallies_sin_prohibidos(self):
        pag = leer("app/regalos-navidad/page.tsx")
        bloque = pag[pag.index("ralliesNoTerminados().map"):pag.index("<RegalosTicketAlto")]
        for texto in (leer("components/EnlaceNavidad.tsx"), bloque):
            hallado = PROHIBIDO.search(sin_comentarios(texto))
            self.assertIsNone(hallado, hallado)

    def test_slugs_precio_de_la_pagina_existen(self):
        pag = leer("app/regalos-navidad/page.tsx")
        slugs = slugs_manuales()
        for s in re.findall(r"\['([a-z0-9-]+-mla\d+)'", pag):
            self.assertIn(s, slugs)


if __name__ == "__main__":
    unittest.main()
