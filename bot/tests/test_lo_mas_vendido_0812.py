"""Bloque «Lo más vendido» (inicio y /regalos-navidad) del 8/12."""
import json
import re
import unittest
from pathlib import Path

FRONT = Path(__file__).resolve().parents[2] / "frontend"
LIB = (FRONT / "lib" / "lo-mas-vendido.ts").read_text(encoding="utf-8")
COMP = (FRONT / "components" / "LoMasVendido.tsx").read_text(encoding="utf-8")
PROHIBIDO = re.compile(
    r"(?i)%|\boff\b|descuento|m[ií]nimo hist[oó]rico|la m[aá]s barata|[uú]ltimas unidades|solo hoy|"
    r"afiliad|ganancia|comisi[oó]n|rall(y|ies)|concurso|premio"
)
# Excepción 17/12/2026: solo BGH y Likon siguen excluidas.
EXCLUIDAS = re.compile(r"(?i)\b(bgh|likon)\b")


class TestLoMasVendido(unittest.TestCase):
    def test_textos(self):
        for src in (LIB, COMP):
            # «3.5 HP» es potencia, no la marca: se saca antes de buscar.
            limpio = re.sub(r"(?<!:)//.*|/\*\*.*?\*/|\d HP\b", "", src)
            self.assertIsNone(PROHIBIDO.search(limpio))
            self.assertIsNone(EXCLUIDAS.search(limpio))
            self.assertNotRegex(limpio, r"\$\s?\d")

    def test_fichas_existen(self):
        seg = json.loads((FRONT / "data" / "seguimiento.json").read_text(encoding="utf-8"))
        manual = (FRONT / "lib" / "seguidos-manuales.ts").read_text(encoding="utf-8")
        slugs = {v["slug"] for v in seg["items"].values()} | set(re.findall(r"slug: '([^']+)'", manual))
        usados = re.findall(r"slug: '([^']+)'", LIB)
        self.assertEqual(len(set(usados)), 12)
        self.assertEqual([s for s in usados if s not in slugs], [])

    def test_ubicacion(self):
        hoy = (FRONT / "app" / "hoy" / "page.tsx").read_text(encoding="utf-8")
        self.assertRegex(hoy, r"<CarruselRegalos />\s*<LoMasVendido />")
        navidad = (FRONT / "app" / "regalos-navidad" / "page.tsx").read_text(encoding="utf-8")
        self.assertLess(navidad.index("<LoMasVendido"), navidad.index("<RegalosTicketAlto"))


if __name__ == "__main__":
    unittest.main()
