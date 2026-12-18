"""Tráfico social al sitio y notebooks/celulares premium arriba en /hoy (pedido de Raifel, 29/11/2026).

Semana 22-28/11: el sitio convirtió 6,9 % (etiqueta `sitio`); calcml y WhatsApp directo a ML, 0 ventas.
- /hoy abre (después del hero) con las vidrieras de notebooks y celulares, antes de «Las 5 de hoy»,
  «Lo que más sube» y el verificador; los bloques no repiten ids.
- HP, OMEN, Victus, Omnibook, BGH, Vivobook y Likon no van en lo destacado.
- Links sociales y el botón «compartir» de las tarjetas van al sitio con UTM, nunca a ML ni a calcml.
"""
import json
import re
import shutil
import subprocess
import unittest
from pathlib import Path

FRONT = Path(__file__).resolve().parents[2] / "frontend"


def _leer(rel: str) -> str:
    return (FRONT / rel).read_text(encoding="utf-8")


class TestOrdenHoy(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.src = _leer("app/hoy/page.tsx")
        cls.jsx = cls.src[cls.src.index("  return (\n    <main"):]

    def test_vidrieras_premium_antes_que_las_5_de_hoy(self):
        nb = self.jsx.index('id="notebooks-hoy"')
        celu = self.jsx.index('id="tecno-hoy"')
        hero = self.jsx.index('data-seccion="hero_filtro"')
        for despues in ('id="top5-hoy"', 'id="mezcla-tendencias-hoy"', "<Verificador />", 'id="ticket-alto-hoy"'):
            self.assertLess(nb, self.jsx.index(despues), despues)
            self.assertLess(celu, self.jsx.index(despues), despues)
        self.assertLess(hero, nb)
        # Una sola vez cada vidriera (no quedó una copia más abajo); 11/12: más «Lo más buscado», primera.
        self.assertEqual(self.jsx.count("<VidrieraTecno"), 3)
        self.assertLess(self.jsx.index('id="lo-mas-buscado"'), nb)

    def test_premium_se_elige_primero_y_no_se_repite(self):
        # 5/12 (plan 10M #5): las vidrieras se muestran por ganancia esperada (porGanancia).
        self.assertLess(self.src.index("const notebooks = vidrieraTecno("), self.src.index("const top5 = porGanancia(elegirMezcla("))
        self.assertIn("const top5 = porGanancia(elegirMezcla(ofertasLight, 5, premiumIds))", self.src)
        self.assertIn("elegirMezcla(ofertasLight, 6, [...top3Ids, ...premiumIds])", self.src)
        self.assertIn("...notebooks.map(o => o.id_ml)], solo: 'celular' })", self.src)

    def test_respaldo_black_friday_con_premium_primero(self):
        bf = _leer("app/black-friday/page.tsx")
        self.assertIn("return [...premium, ...mezcla, ...resto]", bf)
        self.assertIn("elegirMezcla(base, MAX_RESPALDO, premium.map(o => o.id_ml))", bf)


# Excepción 17/12/2026 (pedido del dueño): HP, Omen, Victus, Omnibook y Vivobook se permiten; solo BGH y Likon se excluyen.
EXCLUIDAS = ["Aire BGH Silent Air", "Smart TV Likon 50", "Heladera BGH No Frost"]
PERMITIDAS = ["HP Victus 15", "Notebook HP 250 G10", "HP OMEN 16", "Notebook Hp Omnibook 5", "Asus Vivobook 15", "Notebook Lenovo Omen",
              "Notebook Lenovo IdeaPad Slim 3", "Asus Zenbook 14", "Bomba para pileta 1 hp", "Compresor 2hp 50 litros",
              "iPhone 15 128 GB", "Samsung Galaxy S24"]


class TestMarcasExcluidas(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.prio = _leer("lib/prioridades.ts")
        cls.vid = _leer("lib/vidrieratecno.ts")

    def test_vidriera_sin_hp_y_con_filtro_de_marcas(self):
        marcas = re.search(r"const NB_MARCAS = new Set\(\[([^\]]*)\]\)", self.vid).group(1)
        self.assertNotIn("'HP'", marcas)
        self.assertIn("esMarcaExcluida(e.titulo)", self.vid)
        self.assertIn("esOmen(o.titulo) || esMarcaExcluida(o.titulo)", self.prio)

    @unittest.skipUnless(shutil.which("node"), "hace falta node")
    def test_regex_de_marcas(self):
        # normalizar de lib/categorias = minúsculas sin tildes; acá alcanza con toLowerCase.
        literal = re.search(r"const MARCAS_EXCLUIDAS = (/.+/)\n", self.prio).group(1)
        js = (f"const re = {literal}; const xs = JSON.parse(process.argv[1]);"
              "process.stdout.write(JSON.stringify(xs.map(x => re.test(x.toLowerCase()))))")
        res = subprocess.run(["node", "-e", js, json.dumps(EXCLUIDAS + PERMITIDAS)],
                             capture_output=True, text=True, timeout=30)
        self.assertEqual(res.returncode, 0, res.stderr)
        r = json.loads(res.stdout)
        self.assertEqual(r, [True] * len(EXCLUIDAS) + [False] * len(PERMITIDAS))


class TestCompartirAlSitio(unittest.TestCase):
    def test_boton_whatsapp_de_la_tarjeta(self):
        src = _leer("components/OfertaCard.tsx")
        fn = src.split("function shareWhatsApp")[1].split("\n}\n")[0]
        self.assertIn("https://cazadordeofertas.com.ar${ruta}?utm_source=whatsapp&utm_medium=social", fn)
        self.assertNotIn("url_producto", fn)
        self.assertNotIn("calculadoraml", fn)


if __name__ == "__main__":
    unittest.main()
