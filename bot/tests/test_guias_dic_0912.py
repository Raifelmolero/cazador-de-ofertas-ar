"""Guías nuevas del 9/12 y frase neutra en lugar de «más bajo registrado»."""
import re
import unittest
from pathlib import Path

FRONT = Path(__file__).resolve().parents[2] / "frontend"
SLUGS = re.findall(r"^    slug: '([^']+)'", (FRONT / "lib/guias-dic-0912.ts").read_text(encoding="utf-8"), re.M)


class TestGuiasDic0912(unittest.TestCase):
    def test_cinco_guias_registradas_y_en_llms(self):
        self.assertGreaterEqual(len(SLUGS), 5)
        guias = (FRONT / "lib/guias.ts").read_text(encoding="utf-8")
        self.assertIn("...GUIAS_DIC_0912", guias)
        self.assertIn("...FECHAS_GUIAS_DIC_0912", guias)
        llms = (FRONT / "app/llms.txt/route.ts").read_text(encoding="utf-8")
        full = (FRONT / "app/llms-full.txt/route.ts").read_text(encoding="utf-8")
        for s in SLUGS:
            self.assertIn(f"/guias/{s}", llms)
            self.assertIn(f"'{s}'", full)

    def test_textos_prohibidos(self):
        src = (FRONT / "lib/guias-dic-0912.ts").read_text(encoding="utf-8")
        cuerpo = re.sub(r"//.*", "", src)
        self.assertIsNone(re.search(r"rally|concurso|premio|afiliad|ganancia|mínimo histórico|la más barata|%", cuerpo, re.I))
        self.assertIsNone(re.search(r"\b(hp|omen|victus|omnibook|bgh|vivobook|likon)\b", cuerpo, re.I))

    def test_sin_frase_de_minimo_historico_visible(self):
        for rel in ("components/PartesTarjeta.tsx", "components/OfertasGrid.tsx", "components/Verificador.tsx", "app/precio/[slug]/page.tsx"):
            t = (FRONT / rel).read_text(encoding="utf-8")
            self.assertNotRegex(t, r"(?i)más bajo registrado|más bajo que registramos")


if __name__ == "__main__":
    unittest.main()
