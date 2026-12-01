"""Vidrieras de Navidad y Verano en /hoy y hub /verano (1/12/2026)."""
import json
import re
import shutil
import subprocess
import unittest
from pathlib import Path

FRONT = Path(__file__).resolve().parents[2] / "frontend"
MODULO = FRONT / "lib" / "secciones-temporada.ts"


def leer(rel):
    return (FRONT / rel).read_text(encoding="utf-8")


class TestSeccionesTemporada(unittest.TestCase):
    def test_hoy_anclas_antes_del_top5(self):
        s = leer("app/hoy/page.tsx")
        top5 = s.index('id="top5-hoy"')
        for ancla in ('id="navidad-hoy"', 'id="verano-hoy"'):
            self.assertIn(ancla, s)
            self.assertLess(s.index(ancla), top5)
        # chips del hero a las anclas, y los atajos de verano junto a la sección (no al fondo)
        self.assertIn('href="#navidad-hoy"', s)
        self.assertIn('href="#verano-hoy"', s)
        self.assertLess(s.index("<AtajosVerano />"), top5)

    def test_hub_verano_sitemap_y_redirect_calcml(self):
        self.assertTrue((FRONT / "app/verano/page.tsx").exists())
        self.assertIn("${DEALS_URL}/verano`", leer("app/sitemap.ts"))
        ofertas = re.search(r"const ofertas = \[(.*?)\]", leer("next.config.mjs"), re.S).group(1)
        self.assertIn("'verano'", ofertas)
        self.assertFalse((FRONT / "app/navidad").exists())

    def test_filtros_marca_y_vigencia(self):
        s = MODULO.read_text(encoding="utf-8")
        self.assertIn("esMarcaExcluida(p.titulo)", s)
        self.assertIn("edadVieja", s)
        self.assertIn("diasDesde", s)
        self.assertIn("esMarcaExcluida(p.titulo)", leer("lib/decoracion-navidad.ts"))

    def test_sin_precios_hardcodeados(self):
        for rel in ("lib/secciones-temporada.ts", "lib/decoracion-navidad.ts", "app/verano/page.tsx", "components/SeccionTemporada.tsx"):
            s = leer(rel)
            self.assertNotRegex(s, r"\$\s?\d{2,3}\.\d{3}", rel)
            self.assertNotRegex(s, r"precio_actual\s*[:=]\s*\d", rel)
            self.assertNotRegex(s, r"\b\d{1,3}\s?%\s?(off|OFF)", rel)

    def test_sin_rutas_nuevas_en_mejores(self):
        self.assertEqual(sorted(p.name for p in (FRONT / "app/mejores").iterdir()), ["[slug]", "page.tsx"])

    def test_seo_verano(self):
        s = leer("app/verano/page.tsx")
        titulo = re.search(r"const TITULO = '([^']+)'", s).group(1)
        self.assertLessEqual(len(titulo), 60)
        self.assertNotRegex(titulo, r"\$|\d+\s?%")
        self.assertIn("canonical", s)
        self.assertIn("openGraph", s)


@unittest.skipUnless(shutil.which("node") and (FRONT / "node_modules/jiti").exists(), "sin node/jiti")
class TestFiltrosLogica(unittest.TestCase):
    def evaluar(self, casos):
        js = r"""
const Module = require('module'); const path = require('path'); const cwd = process.cwd()
const orig = Module._resolveFilename
Module._resolveFilename = function (r, ...a) { return orig.call(this, r.startsWith('@/') ? path.join(cwd, r.slice(2)) : r, ...a) }
const jiti = require(path.join(cwd, 'node_modules/jiti'))(path.join(cwd, 'x.js'), { interopDefault: true })
const m = jiti('./lib/secciones-temporada.ts')
const { normalizar } = jiti('./lib/categorias.ts')
const casos = JSON.parse(process.argv[1])
const out = {}
for (const [fn, titulos] of Object.entries(casos)) out[fn] = titulos.map(t => m[fn](normalizar(t)))
const hoy = '2026-12-01'
out.vigente = ['2026-11-24', '2026-11-23', undefined].map(f => m.vigente7({ precio_visto: f }, hoy))
const base = { url_producto: 'x', url_imagen: null, precio_actual: 100000, precio_visto: '2026-11-30' }
out.marca = m.seccionVerano([{ ...base, id_ml: 'A', titulo: 'Aire Acondicionado Split BGH 3000 Frigorias Inverter' },
                             { ...base, id_ml: 'B', titulo: 'Aire Acondicionado Split Philco 3000 Frigorias Inverter' }], 4, hoy)
  .flatMap(g => g.productos.map(p => p.id_ml))
console.log(JSON.stringify(out))
"""
        r = subprocess.run(["node", "-e", js, json.dumps(casos)], cwd=FRONT, capture_output=True, text=True, timeout=120)
        self.assertEqual(r.returncode, 0, r.stderr)
        return json.loads(r.stdout.strip().splitlines()[-1])

    def test_filtros(self):
        out = self.evaluar({
            "esPistolaAgua": [
                "Pistola De Agua Eléctrica Recargable Juguete Verano",
                "Pistola De Agua Alta Presion Portatil Para Auto Y Jardin",
                "Pistola De Agua Para Manguera Riego 7 Funciones",
            ],
            "esInflableVerano": [
                "Flotador Inflable Flamenco Gigante Pileta",
                "Colchón Sommier Inflable 1 Plaza Bomba Eléctrica",
                "Bañera Crioterapia Inflable South Port Portátil",
                "Colchon Inflable Bestway 2 Plazas + Inflador",
            ],
            "esPileta": [
                "Pileta estructural redonda Bestway 56677 4678L",
                "Colchón Inflable Bestway Tritech 2 Plazas",
                "Bomba Filtrante Pelopincho 3800l/h",
            ],
            "esVentilador": ["Ventilador De Pie Liliana 28 Pulgadas", "Cooler Ventilador Pc Rgb 120mm"],
            "esAire": ["Aire Acondicionado Portátil Gadnic AIRCON3X", "Generador De Ozono Para Aire Acondicionado"],
            "esConservadora": ["Conservadora Coleman 54 Latas", "Heladera No Frost Philco 300 L"],
            "esProtectorSolar": ["Protector Solar Isdin Fusion Fluid FPS 50", "Protector Solar Para Auto Parabrisas"],
        })
        self.assertEqual(out["esPistolaAgua"], [True, False, False])
        self.assertEqual(out["esInflableVerano"], [True, False, False, False])
        self.assertEqual(out["esPileta"], [True, False, False])
        self.assertEqual(out["esVentilador"], [True, False])
        self.assertEqual(out["esAire"], [True, False])
        self.assertEqual(out["esConservadora"], [True, False])
        self.assertEqual(out["esProtectorSolar"], [True, False])
        self.assertEqual(out["vigente"], [True, False, False])
        self.assertEqual(out["marca"], ["B"])


if __name__ == "__main__":
    unittest.main()
