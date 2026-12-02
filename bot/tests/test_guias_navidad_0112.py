"""Guías SEO de Navidad 2026 (presupuesto y regalos tech): reglas de contenido y enlaces."""
import re
import unittest
from pathlib import Path

LIB = Path(__file__).resolve().parents[2] / "frontend" / "lib"
ARCHIVO = LIB / "guias-diciembre-2026.ts"
SLUGS = ["regalos-de-navidad-por-presupuesto", "mejores-regalos-tech-para-navidad-2026"]
EXCLUIDAS = ["hp", "omen", "victus", "omnibook", "bgh", "vivobook", "likon"]


def bloque(slug):
    txt = ARCHIVO.read_text(encoding="utf-8")
    ini = txt.index(f"slug: '{slug}'")
    fin = txt.find("\n  {\n    slug:", ini)
    if fin == -1:
        fin = txt.index("\n]\n", ini)
    return txt[ini:fin]


class GuiasNavidad0112(unittest.TestCase):
    def test_slugs_unicos_y_registrados(self):
        todo = "".join(p.read_text(encoding="utf-8") for p in LIB.glob("guias*.ts"))
        for s in SLUGS:
            self.assertEqual(todo.count(f"slug: '{s}'"), 1, s)
        self.assertIn("GUIAS_DICIEMBRE_2026", (LIB / "guias.ts").read_text(encoding="utf-8"))

    def test_seo_largos(self):
        for s in SLUGS:
            b = bloque(s)
            t = re.search(r"seoTitulo: '(.+?)',\n", b).group(1)
            d = re.search(r"seoDescripcion:\s*'(.+?)',\n", b).group(1)
            self.assertLessEqual(len(t), 60, t)
            self.assertLessEqual(len(d), 158, d)
            self.assertIn("2026", t)
            self.assertIn("Navidad", t)

    def test_reglas_de_contenido(self):
        for s in SLUGS:
            b = bloque(s)
            # Texto publicable: sin los hrefs (que pueden llevar números de ids MLA).
            txt = re.sub(r"href: '[^']*'", "", b)
            self.assertIsNone(re.search(r"\$\s?\d", txt), f"{s}: monto")
            self.assertNotIn("%", txt, s)
            self.assertNotIn("mínimo histórico", txt.lower(), s)
            for m in EXCLUIDAS:
                self.assertIsNone(re.search(rf"\b{m}\b", txt, re.I), f"{s}: {m}")
            self.assertIsNone(re.search(r"\b(tienes|puedes|quieres|elige|compara)\b", txt, re.I), f"{s}: tuteo")

    def test_fichas_existentes_y_cta(self):
        fichas = (LIB / "seguidos-manuales.ts").read_text(encoding="utf-8")
        for s in SLUGS:
            b = bloque(s)
            links = re.findall(r"/precio/([a-z0-9-]+)'", b)
            self.assertTrue(links, f"{s}: sin ficha /precio/")
            for slug in links:
                self.assertIn(f"slug: '{slug}'", fichas, f"{s}: ficha inexistente {slug}")
            cta = re.search(r"cta: \{ href: '([^']+)'", b).group(1)
            self.assertIn(cta, ("/regalos-navidad", "/precio-hoy", "/hoy"))
            self.assertIn("'/regalos-navidad'", b)

    def test_cross_links_presupuesto(self):
        b = bloque(SLUGS[0])
        self.assertIn("/guias/que-regalar-en-navidad-segun-presupuesto", b)
        self.assertIn("/regalos-navidad/hasta-300000", b)


if __name__ == "__main__":
    unittest.main()
