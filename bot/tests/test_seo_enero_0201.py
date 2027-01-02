"""SEO/GEO de enero (2/1/2027): textos de Navidad fuera de temporada, páginas sin botón y fechas reales."""
import json
import re
import shutil
import subprocess
import unittest
from pathlib import Path

import pytest

FRONT = Path(__file__).resolve().parents[2] / "frontend"
NODE = shutil.which("node")


def leer(ruta: str) -> str:
    return (FRONT / ruta).read_text(encoding="utf-8")


def landings():
    """slug → textos entre comillas simples de cada landing /mejores/black-friday-*."""
    src = leer("lib/black-friday-landings.ts")
    return {p.split("'", 1)[0]: p.split("\n  },\n")[0] for p in re.split(r"\n  \{\n    slug: '", src)[1:]}


class TestSinNavidadEnEnero(unittest.TestCase):
    def test_pie_y_barra_no_mandan_a_navidad(self):
        for f in ("components/Footer.tsx", "components/NavInferior.tsx"):
            hrefs = re.findall(r"""href[=:]\s*["'`]([^"'`]+)""", leer(f))
            self.assertTrue(hrefs, f)
            self.assertFalse([h for h in hrefs if "navidad" in h or "papa-noel" in h], f)

    def test_lo_navideno_depende_de_la_fecha(self):
        self.assertIn("enlaceNavidadVigente() &&", leer("app/categoria/[slug]/page.tsx"))
        self.assertIn("enlaceNavidadVigente() &&", leer("app/mejores/[slug]/page.tsx"))

    @pytest.mark.skipif(NODE is None, reason="node no disponible")
    def test_cuerpo_de_las_landings_sin_navidad(self):
        textos = []
        for slug, b in landings().items():
            # Lo que el visitante lee (sin keywords ni slugs/enlaces).
            b = re.sub(r"keywords: \[.*?\],", "", b)
            b = re.sub(r"href: '[^']*'", "", b)
            # El título y la descripción los limpia aEnero; acá, el cuerpo.
            b = re.sub(r"\n    (titulo|descripcion):\s*'[^']*'", "", b)
            textos += [[slug, t] for t in re.findall(r"'([^'\n]{12,})'", b)]
        js = re.sub(r"(?m)^export function cuerpoEnero\(t: string\): string", "function cuerpoEnero(t)",
                    "export function cuerpoEnero" + leer("lib/enero.ts").split("export function cuerpoEnero")[1].split("\nconst CAMPOS")[0])
        codigo = (f"{js}\nconst t = JSON.parse(require('fs').readFileSync(0, 'utf8'));"
                  "console.log(JSON.stringify(t.map(([s, x]) => [s, cuerpoEnero(x)])))")
        r = subprocess.run([NODE, "-e", codigo], input=json.dumps(textos), capture_output=True, text=True,
                           encoding="utf-8", timeout=60)
        self.assertEqual(r.returncode, 0, r.stderr)
        malos = [x for x in json.loads(r.stdout) if re.search(r"Navidad|24 de diciembre|iciembre 2026", x[1])
                 and "o Navidad algunos se agotan" not in x[1]]
        self.assertEqual(malos, [])


class TestPaginasSinBoton(unittest.TestCase):
    def test_precio_hoy_mejores_y_landings_ofrecen_productos_con_link(self):
        for f in ("app/precio-hoy/[slug]/page.tsx", "app/mejores/[slug]/page.tsx", "components/black-friday/LandingBF.tsx"):
            src = leer(f)
            self.assertIn("<ProductosConLink", src, f)
            self.assertIn("=== SIN_LINK)", src, f)

    def test_el_bloque_no_crea_links(self):
        src = leer("components/ProductosConLink.tsx")
        self.assertIn("DESTACADOS", src)
        self.assertNotRegex(src, r"https?://|matt_tool|meli\.la")


class TestFechasYRespuestas(unittest.TestCase):
    def test_sitemap_de_paginas_que_cambian(self):
        sm = leer("app/sitemap.ts")
        self.assertRegex(sm, r"/cupones-mercado-libre`, lastModified, changeFrequency: 'daily'")
        self.assertIn("lastModified: comparativasFecha", sm)

    def test_llms_no_promete_horarios_del_bot(self):
        llms = leer("app/llms.txt/route.ts")
        self.assertNotIn("12, 17 y 21", llms)
        for ruta in ("regalos-de-reyes-2027-segun-presupuesto", "vuelta-al-cole-2027-que-comprar-y-cuando", "mejor-celular-para-jugar"):
            self.assertIn(f"/guias/{ruta})", llms)

    def test_guia_para_jugar_responde_free_fire(self):
        g = leer("lib/guias-tecno.ts").split("slug: 'mejor-celular-para-jugar'")[1].split("\n  },\n")[0]
        corta = re.search(r"respuestaCorta:\s*'([^']+)'", g).group(1)
        self.assertTrue(corta.startswith("Para jugar Free Fire"))
        self.assertIn("3 GB", corta)


if __name__ == "__main__":
    unittest.main()
