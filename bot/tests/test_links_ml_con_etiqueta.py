"""Ningún link saliente a Mercado Libre puede ir sin etiqueta de afiliado (matt_word + matt_tool).

11/12/2026: la calculadora y /descuentos-inflados mandaban a ML sin etiqueta durante semanas y nadie
lo notó (comisión perdida). Este test falla si vuelve a pasar:
  1. un link a mercadolibre.com.ar escrito a mano en el código sin matt_tool (salvo ayuda/legales/
     páginas de vendedores, que no son para comprar);
  2. el uso de sinAfiliado() fuera de su definición;
  3. un href con una URL de ML armada a mano sin pasar por paginaML/busquedaML.
Los links de productos (url_producto) ya traen la etiqueta desde los datos (lib/productos.ts).
"""
import re
import unittest
from pathlib import Path

FRONT = Path(__file__).resolve().parents[2] / "frontend"
CARPETAS = ("app", "components", "lib")
URL_ML = re.compile(r"https?://[a-z0-9.-]*mercadolibre\.com\.ar[^\s'\"`)<>]*")
# Páginas que no son para comprar: ayuda, legales, simulador de costos, notas y documentación de vendedores.
SIN_ETIQUETA_OK = re.compile(
    r"mercadolibre\.com\.ar/(ayuda|simulador-de-costos|l/promociones|nota/)|^https?://(vendedores|developers)\."
)
# Rutas de cupones/ofertas: valen solo si la página las pasa por paginaML().
SOLO_TEXTO_OK = re.compile(r"mercadolibre\.com\.ar/(cupones|ofertas/cuponera|ofertas)\b")


def _fuentes():
    for carpeta in CARPETAS:
        for p in (FRONT / carpeta).rglob("*"):
            if p.suffix in (".ts", ".tsx") and "node_modules" not in p.parts:
                yield p, p.read_text(encoding="utf-8")


class TestLinksMLConEtiqueta(unittest.TestCase):
    def test_urls_de_ml_a_mano_llevan_etiqueta(self):
        malos = []
        for p, src in _fuentes():
            for n, linea in enumerate(src.splitlines(), 1):
                for m in URL_ML.finditer(linea):
                    url = m.group(0)
                    if "matt_tool=37267219" in url or "${TAG}" in url or SIN_ETIQUETA_OK.search(url):
                        continue
                    # Cupones/cuponera: el href final se arma con paginaML() en la misma página.
                    if SOLO_TEXTO_OK.search(url) and "paginaML(" in src:
                        continue
                    malos.append(f"{p.relative_to(FRONT)}:{n}: {url}")
        self.assertEqual(malos, [], "Links a ML sin etiqueta de afiliado:\n" + "\n".join(malos))

    def test_no_se_usa_sin_afiliado(self):
        usos = []
        for p, src in _fuentes():
            if p.name == "afiliado.ts":
                continue
            if re.search(r"\bsinAfiliado\s*\(", src):
                usos.append(str(p.relative_to(FRONT)))
        self.assertEqual(usos, [], "sinAfiliado() quita la etiqueta de afiliado; no usarlo en links a ML: " + ", ".join(usos))

    def test_calculadora_y_descuentos_inflados_con_etiqueta(self):
        ficha = (FRONT / "app" / "calculadora" / "[id]" / "page.tsx").read_text(encoding="utf-8")
        card = (FRONT / "components" / "ProductCard.tsx").read_text(encoding="utf-8")
        inflados = (FRONT / "app" / "descuentos-inflados" / "page.tsx").read_text(encoding="utf-8")
        # 27/12: en la calculadora va url_producto (trae matt_word=web y el clic lo pasa a calcml), no el meli.la
        # oficial: ese lleva `web` fija y los clics de vendedores ensuciaban la etiqueta que más vende.
        self.assertIn("href={producto.url_producto}", ficha)
        self.assertIn("href={producto.url_producto}", card)
        self.assertIn("href={conOficial(paginaML(c.url))}", inflados)


if __name__ == "__main__":
    unittest.main()
