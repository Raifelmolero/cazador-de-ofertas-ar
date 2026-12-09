"""Carrusel «Los más elegidos para regalar» en el inicio y blogs de compra del 7/12."""
import json
import re
import unittest
from pathlib import Path

FRONT = Path(__file__).resolve().parents[2] / "frontend"
LIB = (FRONT / "lib" / "carrusel-regalos.ts").read_text(encoding="utf-8")
COMP = (FRONT / "components" / "CarruselRegalos.tsx").read_text(encoding="utf-8")
BLOGS = (FRONT / "lib" / "guias-blogs-0712.ts").read_text(encoding="utf-8")
EXCLUIDAS = re.compile(r"\b(hp|omen|victus|omnibook|bgh|vivobook|likon)\b", re.I)
PROHIBIDO = re.compile(r"(?i)%|m[ií]nimo hist[oó]rico|la m[aá]s barata|[uú]ltimas unidades|solo hoy|rall(y|ies)|concurso|premio|afiliad|comisi[oó]n")


def sin_comentarios(src: str) -> str:
    return re.sub(r"(?<!:)//.*", "", src)


class TestCarruselRegalos(unittest.TestCase):
    def test_orden_y_cantidad(self):
        nombres = re.findall(r"nombre: '([^']+)'", LIB)
        self.assertEqual(len(nombres), 18)
        self.assertTrue(nombres[0].startswith("iPhone 17 Pro Max"))
        # celulares y notebooks primero; después TV, aire, bici, Switch, PlayStation y colchón
        cola = [n.split()[0] for n in nombres[12:]]
        self.assertEqual(cola, ["Smart", "Aire", "Bicicleta", "Nintendo", "Sony", "Colchón"])
        self.assertTrue(all(re.search(r"iPhone|Galaxy S|Notebook", n) for n in nombres[:12]))

    def test_fichas_existen(self):
        seg = json.loads((FRONT / "data" / "seguimiento.json").read_text(encoding="utf-8"))
        seg_slugs = {v["slug"] for v in seg["items"].values() if isinstance(v, dict) and "slug" in v}
        manual = (FRONT / "lib" / "seguidos-manuales.ts").read_text(encoding="utf-8")
        for s in re.findall(r"slug: '([^']+)'", LIB):
            self.assertTrue(s in seg_slugs or s in manual, s)

    def test_sin_precios_escritos_ni_textos_prohibidos(self):
        for src in (LIB, COMP):
            limpio = sin_comentarios(src)
            self.assertNotRegex(limpio, r"\$\s?\d")
            self.assertIsNone(PROHIBIDO.search(limpio))
            self.assertIsNone(EXCLUIDAS.search(limpio))
        self.assertIn("Ver precio de hoy", COMP)

    def test_en_el_inicio_debajo_del_primer_bloque(self):
        hoy = (FRONT / "app" / "hoy" / "page.tsx").read_text(encoding="utf-8")
        i = hoy.index("<CarruselRegalos")
        self.assertLess(hoy.index('seccion="portada-notebooks"'), i)
        self.assertLess(i, hoy.index('seccion="portada-ticket-alto"'))


class TestBlogs0712(unittest.TestCase):
    def test_registradas(self):
        guias = (FRONT / "lib" / "guias.ts").read_text(encoding="utf-8")
        self.assertIn("...GUIAS_BLOGS_0712,", guias)
        self.assertIn("...FECHAS_GUIAS_BLOGS_0712,", guias)
        llms = (FRONT / "app" / "llms.txt" / "route.ts").read_text(encoding="utf-8")
        self.assertIn("GUIAS_BLOGS_0712.map", llms)

    def test_seo_faq_y_textos(self):
        bloques = re.split(r"\n  \{\n    slug: ", BLOGS)[1:]
        self.assertEqual(len(bloques), 9)
        for b in bloques:
            slug = b.split("'")[1]
            st = re.search(r"seoTitulo: '(.+?)',\n", b).group(1)
            sd = re.search(r"seoDescripcion: '(.+?)',\n", b).group(1)
            self.assertLessEqual(len(st), 60, slug)
            self.assertLessEqual(len(sd), 158, slug)
            self.assertEqual(len(re.findall(r"\{ q: '", b)), 4, slug)
            self.assertNotIn("'/mejores/", b, slug)
        limpio = sin_comentarios(BLOGS)
        self.assertIsNone(PROHIBIDO.search(limpio))
        self.assertIsNone(EXCLUIDAS.search(limpio))
        self.assertNotRegex(limpio, r"\$\s?\d")
        self.assertNotIn("G88", limpio)


if __name__ == "__main__":
    unittest.main()
