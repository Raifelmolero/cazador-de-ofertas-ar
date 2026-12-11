"""Lote del deploy del 5/12 (rama proximo-deploy-0512, encima de regalos-0112 / PR #113).

Switch 2 sola, guías de los rallies Nintendo y L'Oréal, rallies visibles según la hora real del
navegador (VentanaRally), acceso directo en el banner de Navidad y bloque «Más de …» en las fichas.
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
HAY_NODE = bool(shutil.which("node")) and TS.exists()
SLUGS = ["rally-nintendo-que-consola-y-juegos-regalar-2026", "rally-loreal-que-comprar-en-diciembre-2026"]
PROHIBIDO = re.compile(r"%|cup[oó]n|m[ií]nimo hist[oó]rico|\bhp\b|\bomen\b|victus|omnibook|\bbgh\b|vivobook|likon", re.I)


def leer(rel):
    return (FRONT / rel).read_text(encoding="utf-8")


def sin_comentarios(t):
    return re.sub(r"(?m)^\s*//.*$", "", t)


def bloque_guia(slug):
    txt = leer("lib/guias-diciembre-2026.ts")
    ini = txt.index(f"slug: '{slug}'")
    fin = txt.find("\n  {\n    slug:", ini)
    if fin == -1:
        fin = txt.index("\n]\n", ini)
    return txt[ini:fin]


class TestSwitch2Sola(unittest.TestCase):
    def test_ficha_sin_precio_y_en_rally_y_elegidos(self):
        src = leer("lib/seguidos-manuales.ts")
        b = src[src.index("id: 'MLA48921521'"):]
        b = b[: b.index("\n  },")]
        self.assertIn("slug: 'consola-nintendo-switch-2-mla48921521'", b)
        self.assertIn("sinPrecioRegistrado: true", b)
        self.assertIn("serie: [],", b)
        self.assertIn("img: null", b)
        self.assertIn("ver precio en mercado libre", b.lower())
        self.assertNotRegex(b, r"seo\w+:[^\n]*\$\s*\d")
        self.assertIn("consola-nintendo-switch-2-mla48921521", leer("lib/rallies-navidad.ts"))
        self.assertIn("consola-nintendo-switch-2-mla48921521", leer("lib/mas-elegidos-regalar.ts"))

    def test_no_se_eligio_el_otro_mla_ambiguo(self):
        for rel in ("lib/seguidos-manuales.ts", "lib/rallies-navidad.ts", "lib/mas-elegidos-regalar.ts"):
            self.assertNotIn("MLA49200061", sin_comentarios(leer(rel)))


class TestGuiasRallies(unittest.TestCase):
    """9/12: las guías y la página de los rallies se retiraron; quedan 301 a guías neutras."""

    def test_guias_y_pagina_retiradas_con_301(self):
        cfg = leer("next.config.mjs")
        todo = "".join(p.read_text(encoding="utf-8") for p in (FRONT / "lib").glob("guias*.ts"))
        for s in SLUGS:
            self.assertNotIn(f"slug: '{s}'", todo)
            self.assertIn(f"'/guias/{s}':", cfg)
            self.assertNotIn(f"/guias/{s}", leer("app/llms.txt/route.ts"))
        self.assertIn("'/rally-nintendo': '/guias/regalos-gamer-navidad-2026'", cfg)
        self.assertFalse((FRONT / "app" / "rally-nintendo").exists())

    def test_rallies_enlazan_guias_neutras_que_existen(self):
        rallies = leer("lib/rallies-navidad.ts")
        todo = "".join(p.read_text(encoding="utf-8") for p in (FRONT / "lib").glob("guias*.ts"))
        for slug in re.findall(r"guia: \{ slug: '([a-z0-9-]+)'", rallies):
            self.assertNotIn("rally", slug)
            self.assertIn(f"slug: '{slug}'", todo)


class TestVentanaRally(unittest.TestCase):
    def test_componente_cliente_decide_con_la_hora_real(self):
        v = leer("components/VentanaRally.tsx")
        self.assertTrue(v.startswith("'use client'"))
        self.assertIn("Date.now()", v)
        self.assertIn("useSyncExternalStore", v)  # useEffect+setState rompe el lint de React
        self.assertIn("hidden={!visible}", v)

    def test_pagina_y_banner_usan_ventana(self):
        for rel in ("app/regalos-navidad/page.tsx", "components/EnlaceNavidad.tsx"):
            src = leer(rel)
            self.assertIn("<VentanaRally", src, rel)
            self.assertIn("ralliesNoTerminados", src, rel)
            self.assertIn("visibleAlBuild", src, rel)
        self.assertIn('href={`/regalos-navidad#${r.id}`}', leer("components/EnlaceNavidad.tsx"))

    def test_textos_nuevos_limpios(self):
        for rel in ("components/VentanaRally.tsx", "components/MasDelRally.tsx", "components/EnlaceNavidad.tsx", "lib/rallies-navidad.ts"):
            hallado = PROHIBIDO.search(sin_comentarios(leer(rel)))
            self.assertIsNone(hallado, f"{rel}: {hallado}")

    def test_ficha_muestra_mas_del_rally(self):
        p = leer("app/precio/[slug]/page.tsx")
        self.assertEqual(p.count("<MasDelRally slug={s.slug} />"), 2)


_NODE = r"""
const ts = require(process.argv[1]); const fs = require('fs');
const js = ts.transpileModule(fs.readFileSync(process.argv[2], 'utf8'),
  { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText;
const m = { exports: {} }; new Function('module', 'exports', js)(m, m.exports); const R = m.exports;
const out = {};
for (const i of JSON.parse(process.argv[3])) out[i] = R.ralliesNoTerminados(new Date(i)).map(r => r.id);
out.ventana = R.ventanaRally(R.RALLIES[1]);
out.ficha = [R.rallyDeFicha('consola-nintendo-switch-2-mla48921521')?.id, R.rallyDeFicha('kit-elvive-dream-liso-mla53514934')?.id, R.rallyDeFicha('no-existe') ?? null];
console.log(JSON.stringify(out));
"""

INSTANTES = {
    "2026-12-02T12:00:00-03:00": ["loreal-navidad", "nintendo-switch-navidad"],
    "2026-12-12T23:59:00-03:00": ["loreal-navidad", "nintendo-switch-navidad"],
    "2026-12-13T00:00:00-03:00": ["nintendo-switch-navidad"],
    "2026-12-19T23:59:00-03:00": ["nintendo-switch-navidad"],
    "2026-12-20T00:00:00-03:00": [],
}


@unittest.skipUnless(HAY_NODE, "falta node o typescript")
class TestRalliesNoTerminados(unittest.TestCase):
    def test_ventanas_y_fichas(self):
        r = subprocess.run(
            ["node", "-e", _NODE, str(TS / "lib" / "typescript.js"), str(FRONT / "lib" / "rallies-navidad.ts"), json.dumps(list(INSTANTES))],
            capture_output=True, text=True, timeout=60,
        )
        self.assertEqual(r.returncode, 0, r.stderr)
        out = json.loads(r.stdout)
        for instante, esperado in INSTANTES.items():
            self.assertEqual(out[instante], esperado, instante)
        # Nintendo: del 5/12 00:00 al 19/12 23:59:59.999, hora argentina (UTC-3).
        self.assertEqual(out["ventana"]["inicio"], 1796439600000)
        self.assertEqual(out["ventana"]["fin"], 1797735599999)
        self.assertEqual(out["ficha"], ["nintendo-switch-navidad", "loreal-navidad", None])


if __name__ == "__main__":
    unittest.main()
