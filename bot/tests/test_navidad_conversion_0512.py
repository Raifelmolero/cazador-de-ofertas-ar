"""Navidad, rallies y conversión para el deploy del 5/12/2026.

La lógica de ventana vive en lib/rallies-navidad.ts (módulo puro): se transpila y se corre en node.
El resto son chequeos sobre el código, sin pegarle a Mercado Libre.
"""
import json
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
const casos = JSON.parse(process.argv[3]);
const out = {};
for (const c of casos) out[c.id] = R.guiaRallyIndexable(c.slug, new Date(c.cuando));
const pocos = new Set(['solo-una']);
out.poco = R.guiaRallyIndexable(
  'rally-loreal-que-comprar-en-diciembre-2026',
  new Date('2026-12-05T15:00:00-03:00'),
  pocos,
);
out.ajena = R.guiaRallyIndexable('que-notebook-regalar-en-navidad', new Date('2026-12-05T15:00:00-03:00'));
console.log(JSON.stringify(out));
"""

CASOS = [
    # Más de 3 días antes del inicio: noindex.
    {"id": "loreal-lejos", "slug": "rally-loreal-que-comprar-en-diciembre-2026", "cuando": "2026-11-20T12:00:00-03:00", "ok": False},
    {"id": "nintendo-lejos", "slug": "rally-nintendo-que-consola-y-juegos-regalar-2026", "cuando": "2026-11-20T12:00:00-03:00", "ok": False},
    # Dentro del margen de 3 días (el deploy agrupado): se indexa para no perder el arranque.
    {"id": "loreal-margen", "slug": "rally-loreal-que-comprar-en-diciembre-2026", "cuando": "2026-12-01T12:00:00-03:00", "ok": True},
    {"id": "nintendo-margen", "slug": "rally-nintendo-que-consola-y-juegos-regalar-2026", "cuando": "2026-12-02T18:00:00-03:00", "ok": True},
    # Ventana abierta el día del deploy (5/12).
    {"id": "loreal-5", "slug": "rally-loreal-que-comprar-en-diciembre-2026", "cuando": "2026-12-05T21:30:00-03:00", "ok": True},
    {"id": "nintendo-5", "slug": "rally-nintendo-que-consola-y-juegos-regalar-2026", "cuando": "2026-12-05T21:30:00-03:00", "ok": True},
    # L'Oréal cierra el 12; Nintendo sigue.
    {"id": "loreal-13", "slug": "rally-loreal-que-comprar-en-diciembre-2026", "cuando": "2026-12-13T12:00:00-03:00", "ok": False},
    {"id": "nintendo-13", "slug": "rally-nintendo-que-consola-y-juegos-regalar-2026", "cuando": "2026-12-13T12:00:00-03:00", "ok": True},
    {"id": "nintendo-20", "slug": "rally-nintendo-que-consola-y-juegos-regalar-2026", "cuando": "2026-12-20T12:00:00-03:00", "ok": False},
]


def leer(ruta):
    return (FRONT / ruta).read_text(encoding="utf-8")


class TestRallyIndexable(unittest.TestCase):
    @classmethod
    @unittest.skipUnless(HAY_NODE, "falta node o typescript")
    def setUpClass(cls):
        r = subprocess.run(
            ["node", "-e", _NODE, str(TS / "lib" / "typescript.js"), str(RALLIES), json.dumps(CASOS)],
            capture_output=True, text=True, timeout=60,
        )
        assert r.returncode == 0, r.stderr
        cls.out = json.loads(r.stdout)

    @unittest.skipUnless(HAY_NODE, "falta node o typescript")
    def test_ventana_y_margen_de_deploy(self):
        for c in CASOS:
            self.assertEqual(self.out[c["id"]], c["ok"], c["id"])

    @unittest.skipUnless(HAY_NODE, "falta node o typescript")
    def test_pocas_fichas_noindex_y_guia_ajena_sigue(self):
        self.assertFalse(self.out["poco"])
        self.assertTrue(self.out["ajena"])


class TestCableado(unittest.TestCase):
    def test_sitemap_y_guia_usan_la_ventana(self):
        self.assertIn("guiaRallyIndexable", leer("app/sitemap.ts"))
        guia = leer("app/guias/[slug]/page.tsx")
        self.assertIn("guiaRallyIndexable", guia)
        self.assertIn("estadoRally", guia)
        self.assertIn("EN OFERTA HOY", guia)
        self.assertNotIn("HOY EN SU PRECIO MÁS BAJO", guia)
        self.assertIn("esAccesorioNoDestacar", guia)

    def test_ancla_no_destaca_tuf_ni_omen(self):
        src = leer("lib/ancla-oferta.ts")
        self.assertIn("tuf", src)
        self.assertIn("a15", src)
        self.assertIn("esOmen", src)
        self.assertIn("esMarcaExcluida", src)
        for ruta in ("components/CtaAncla.tsx", "components/PuentesNavidad.tsx"):
            texto = leer(ruta).lower()
            self.assertNotIn("tuf a15", texto)
            self.assertNotIn("omen", texto)
        # La ancla de /hoy pasa por elegirAncla, que descarta TUF A15 y OMEN.
        self.assertIn("elegirAncla", leer("app/hoy/page.tsx"))

    def test_hoy_y_navidad_tienen_cta_arriba(self):
        hoy = leer("app/hoy/page.tsx")
        self.assertIn("anclaHome", hoy)
        self.assertIn("<CtaAncla", hoy)
        self.assertIn("ancla_home_fija", hoy)
        nav = leer("app/regalos-navidad/page.tsx")
        self.assertIn("<CtaAncla", nav)
        self.assertIn("navidad_barra_fija", nav)
        self.assertIn("<PuentesNavidad", nav)
        self.assertIn("fichasPublicables", nav)
        rango = leer("app/regalos-navidad/[presupuesto]/page.tsx")
        self.assertIn("<CtaAncla", rango)
        self.assertIn("FAQPage", rango)
        self.assertIn("busquedaML", rango)

    def test_precio_avisa_si_el_precio_puede_haber_cambiado(self):
        p = leer("app/precio/[slug]/page.tsx")
        self.assertIn("precioViejo", p)
        self.assertIn("Confirmá el precio en Mercado Libre", p)
        self.assertIn("Ver en Mercado Libre", p)
        # El botón queda antes del veredicto largo.
        self.assertLess(p.index("precio_cta"), p.index("<MomentoDeCompra"))

    def test_audit_ya_cubierto_no_se_rompe(self):
        mejores = leer("app/mejores/[slug]/page.tsx")
        self.assertIn("productos.length < 4", mejores)
        self.assertIn("Ver {c.nombre} en Mercado Libre", mejores)
        self.assertIn("productos.length > 0 &&", mejores)
        self.assertIn("Top de la semana", leer("components/TopConcurso.tsx"))
        self.assertNotIn("Top del finde", leer("components/TopConcurso.tsx"))
        calc = leer("lib/calc-ofertas.ts")
        self.assertIn("enlaces?.length", calc)
        self.assertIn("/regalos-navidad", calc)
        self.assertIn("mejores-ventiladores", calc)
        self.assertIn("/categoria/piletas", calc)
        self.assertIn("black-friday-juguetes", calc)

    def test_titulos_de_diciembre_entran_en_google(self):
        # Tope que usa lib/seo.ts
        self.assertLessEqual(len("Regalos de Navidad 2026 por presupuesto — Cazador de Ofertas AR"), 65)
        desc = "Ideas de regalos de Navidad 2026 en Mercado Libre: por presupuesto, para él, ella y chicos. Precio de hoy contra el más bajo que registramos."
        self.assertLessEqual(len(desc), 158)
        self.assertLessEqual(len("Qué regalar en Navidad 2026 según presupuesto"), 65)
        self.assertLessEqual(len("Qué regalarle a un chico en Navidad 2026"), 65)


if __name__ == "__main__":
    unittest.main()
