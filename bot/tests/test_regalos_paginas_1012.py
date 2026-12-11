"""Los enlaces a las páginas de regalo nuevas coinciden con las que se generan."""
import re
import unittest
from pathlib import Path

LIB = Path(__file__).resolve().parents[2] / "frontend" / "lib"


class RegalosPaginas(unittest.TestCase):
    def test_enlaces_y_paginas_coinciden(self):
        paginas = re.findall(r"^    slug: '([a-z0-9-]+)'", (LIB / "regalos-paginas.ts").read_text(encoding="utf-8"), re.M)
        bloque = (LIB / "puentes-navidad.ts").read_text(encoding="utf-8").split("PERSONAS_NAVIDAD = [")[1].split("] as const")[0]
        self.assertEqual(re.findall(r"/regalos-navidad/([a-z0-9-]+)'", bloque), paginas)


if __name__ == "__main__":
    unittest.main()
