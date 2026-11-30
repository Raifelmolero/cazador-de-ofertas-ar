"""Crecimiento 30/11/2026, segunda tanda (rama crecimiento-3011).

- calcml → sitio de ofertas: bloque post-BF (AvisoOfertasCalculadora) y link «Ofertas de hoy» en
  CalcHeader, con utm_source=calcml y destinos del sitio (nunca listados de ML).
- /hoy: franja de notebooks con 8 lugares, Gigabyte, y las de más de $2 M al final.
- «Completá tu compra» (lib/bundles-notebook): accesorios reales, precio fresco, sin marcas excluidas.
"""
import re
import unittest
from pathlib import Path

FRONT = Path(__file__).resolve().parents[2] / "frontend"
EXCLUIDAS = re.compile(r"\b(hp|omen|victus|omnibook|bgh|vivobook|likon)\b", re.I)


def _leer(rel: str) -> str:
    return (FRONT / rel).read_text(encoding="utf-8")


class TestCalcmlPostBF(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.aviso = _leer("components/AvisoOfertasCalculadora.tsx")
        cls.header = _leer("components/CalcHeader.tsx")

    def test_destinos_del_sitio_con_utm(self):
        for ruta in ("/hoy", "/mejores/mejores-notebooks", "/mejores/mejores-celulares", "/regalos-navidad"):
            self.assertIn(f"desdeCalculadora(`${{DEALS_URL}}{ruta}`)", self.aviso, ruta)
        self.assertNotIn("mercadolibre.com", self.aviso)
        self.assertNotRegex(self.aviso, r"\$\s?\d|\d+\s*%\s*OFF")

    def test_nunca_junto_al_aviso_bf(self):
        self.assertIn("if (avisoBFVigente()) return null", self.aviso)
        self.assertIn("if (!avisoBFVigente()) return null", _leer("components/AvisoBFCalculadora.tsx"))
        for src in (self.header, _leer("app/calculadora/[id]/page.tsx")):
            self.assertIn("<AvisoOfertasCalculadora />", src)

    def test_link_ofertas_de_hoy_en_el_header(self):
        self.assertIn("<a href={OFERTAS_HOY_CALC}", self.header)
        self.assertIn("Ofertas de hoy", self.header)
        self.assertIn("export const OFERTAS_HOY_CALC = desdeCalculadora(`${DEALS_URL}/hoy`)", self.aviso)


class TestNotebooksHoy(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.hoy = _leer("app/hoy/page.tsx")
        cls.vid = _leer("lib/vidrieratecno.ts")

    def test_cupo_y_techo(self):
        bloque = self.hoy.split("const notebooks = vidrieraTecno({", 1)[1].split("})", 1)[0]
        cantidad = int(re.search(r"cantidad: Math\.max\((\d+),", bloque).group(1))
        self.assertGreaterEqual(cantidad, 8)
        # `hasta` $2 M es el rango preferido (el que más se vende); lo de arriba entra igual, al final.
        preferido = int(re.search(r"hasta: ([\d_]+)", bloque).group(1).replace("_", ""))
        self.assertEqual(preferido, 2_000_000)
        self.assertIn("const enRango = (i: ItemTecno) => (hasta && i.precio_actual > hasta ? 1 : 0)", self.vid)

    def test_gigabyte_en_vidriera_y_comparador(self):
        marcas = re.search(r"const NB_MARCAS = new Set\(\[([^\]]*)\]\)", self.vid).group(1)
        self.assertIn("'Gigabyte'", marcas)
        self.assertNotIn("'HP'", marcas)
        self.assertIn("[/\\bgigabyte\\b/, 'Gigabyte']", _leer("lib/comparador.ts"))

    def test_completa_con_la_categoria_notebooks_y_filtra_marcas(self):
        self.assertIn("ofertasDeCategoria(cat)", self.vid)
        self.assertIn("marca: marcaNotebook(o.titulo)", self.vid)
        self.assertIn("esMarcaExcluida(e.titulo)", self.vid)


# Las regex de TIPOS se copian tal cual del módulo (misma sintaxis en JS y Python).
class TestCompletaTuCompra(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.mod = _leer("lib/bundles-notebook.ts")
        cls.comp = _leer("components/CompletaTuCompra.tsx")
        cls.tipos = {t: re.compile(r) for t, r in re.findall(r"tipo: '(\w+)', re: /(.+?)/, q:", cls.mod)}
        cls.no_va = re.compile(re.search(r"const NO_VA = /(.+)/\n", cls.mod).group(1))

    def _tipo(self, titulo):
        t = titulo.lower()
        if self.no_va.search(t):
            return None
        return next((k for k, r in self.tipos.items() if r.search(t)), None)

    def test_filtro_por_titulo(self):
        self.assertEqual(self._tipo("Funda Para Laptop De 15.6 Y 16 Pulgadas"), "funda")
        self.assertEqual(self._tipo("Funda Para Macbook Air 13.6 M2"), "funda")
        self.assertEqual(self._tipo("Mochila Porta Notebook Samsonite 15 Century"), "mochila")
        self.assertEqual(self._tipo("Mouse Inalámbrico Logitech M650"), "mouse")
        for no in ("Mochila Vertex Bullpadel Padel Hueso", "Mochila Porta Bebe Notebook", "Funda De Cuero Para iPhone 15",
                   "Mochila Fumigador 20 litros", "Mousepad gamer xl", "Mochila Escolar Porta Notebook"):
            self.assertIsNone(self._tipo(no), no)

    def test_sin_precios_inventados_ni_excluidas(self):
        self.assertIn("dias !== null && dias <= DIAS_PRECIO_VIEJO", self.mod)
        self.assertIn("o.precio_actual > 0", self.mod)
        self.assertIn("!esMarcaExcluida(o.titulo)", self.mod)
        self.assertIn("return out.length >= 2 ? out : []", self.mod)
        self.assertIn("if (items.length < 2) return null", self.comp)
        self.assertNotRegex(self.mod + self.comp, r"\$\s?\d{2}")

    def test_links_internos(self):
        self.assertIn("`/precio/${slugs[o.id_ml]}`", self.mod)
        self.assertIn("`/hoy?q=${encodeURIComponent(q)}`", self.mod)
        self.assertNotIn("url_producto", self.mod + self.comp)
        self.assertNotIn("'use client'", self.comp)

    def test_en_hoy_debajo_de_notebooks_y_en_fichas_de_notebook(self):
        hoy = _leer("app/hoy/page.tsx")
        jsx = hoy[hoy.index("  return (\n    <main"):]
        self.assertLess(jsx.index('id="notebooks-hoy"'), jsx.index("<CompletaTuCompra"))
        self.assertLess(jsx.index("<CompletaTuCompra"), jsx.index('id="tecno-hoy"'))
        self.assertIn("cat?.slug === 'notebooks' ? accesoriosNotebook(", _leer("app/precio/[slug]/page.tsx"))

    def test_busqueda_sigue_sin_filtrar_marcas(self):
        self.assertNotIn("esMarcaExcluida", _leer("components/OfertasGrid.tsx"))


if __name__ == "__main__":
    unittest.main()
