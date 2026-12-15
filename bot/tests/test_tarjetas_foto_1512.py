"""Tarjetas con foto, % OFF y cuotas (15/12, pedido de Raifel: «la foto sí o sí», descuento y cuotas bien a la vista).

- La relectura nocturna trae la foto (JSON-LD), el precio tachado y «Mismo precio en N cuotas» del cuadro de precio.
- Tachado y cuotas valen solo para la lectura en la que se vieron: si la relectura no los encuentra, se borran.
- La tarjeta calcula el % solo contra el tachado de la misma lectura y muestra cuotas solo si el dato está.
"""
import json
import re
import shutil
import subprocess
import sys
import unittest
from datetime import datetime, timedelta, timezone
from pathlib import Path

import pytest

RAIZ = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(RAIZ / "bot"))
sys.path.insert(0, str(RAIZ / "bot" / "tools"))
import actualizar_lo_mas_vendido as S  # noqa: E402

FRONT = RAIZ / "frontend"
LISTA_TS = FRONT / "lib" / "lo-mas-vendido-lista.ts"
NODE = shutil.which("node")
AR = timezone(timedelta(hours=-3))
IMG = "https://http2.mlstatic.com/D_NQ_NP_2X_860675-MLA118776527077_102026-F.webp"


def ficha(precio="1599999", imagen=IMG, extra=""):
    ld = {"@type": "Product", "name": "Consola", "image": imagen,
          "offers": {"@type": "Offer", "price": precio, "availability": "https://schema.org/InStock"}}
    return f'<html><script type="application/ld+json">{json.dumps(ld)}</script>{extra}</html>'


CUADRO = ('<s aria-label="Antes: 1889999 pesos" class="andes-money-amount--previous">$ 1.889.999</s>'
          '<p>Mismo precio en <span>12</span> cuotas de <span>$ 133.333</span></p>')


class TestParsearFicha(unittest.TestCase):
    def test_trae_foto_tachado_y_cuotas(self):
        r = S.parsear_ficha(ficha(extra=CUADRO))
        self.assertEqual(r["precio"], 1599999)
        self.assertEqual(r["imagen"], IMG)
        self.assertEqual(r["precio_tachado"], 1889999)
        self.assertEqual(r["cuotas_sin_interes"], 12)

    def test_foto_en_lista_y_hosts_ajenos(self):
        self.assertEqual(S.parsear_ficha(ficha(imagen=["https://otro.com/a.jpg", IMG]))["imagen"], IMG)
        self.assertIsNone(S.parsear_ficha(ficha(imagen="http://http2.mlstatic.com/x.webp"))["imagen"])
        self.assertIsNone(S.parsear_ficha(ficha(imagen="https://mlstatic.com.evil.com/x.webp"))["imagen"])

    def test_sin_cuadro_no_hay_tachado_ni_cuotas(self):
        r = S.parsear_ficha(ficha())
        self.assertIsNone(r["precio_tachado"])
        self.assertIsNone(r["cuotas_sin_interes"])

    def test_avisos_generales_de_medios_de_pago_no_cuentan(self):
        r = S.parsear_ficha(ficha(extra="<p>Hasta 12 cuotas sin interés con tarjetas seleccionadas</p>"))
        self.assertIsNone(r["cuotas_sin_interes"])

    def test_tachado_absurdo_se_ignora(self):
        menor = '<s aria-label="Antes: 1000 pesos"></s>'
        enorme = '<s aria-label="Antes: 99999999 pesos"></s>'
        self.assertIsNone(S.parsear_ficha(ficha(extra=menor))["precio_tachado"])
        self.assertIsNone(S.parsear_ficha(ficha(extra=enorme))["precio_tachado"])


class TestActualizar(unittest.TestCase):
    AHORA = datetime(2026, 12, 15, 21, 0, tzinfo=AR)

    def base(self, **kw):
        p = {"id": "MLA80242025", "titulo": "Consola Nintendo Switch 2", "categoria": "Consolas", "precio": 1599999,
             "url": "https://www.mercadolibre.com.ar/p/MLA80242025", "leido_en": "2026-12-14T09:16:00-03:00", "orden": 1}
        p.update(kw)
        return p

    def test_la_relectura_guarda_foto_tachado_y_cuotas(self):
        lec = {"precio": 1599999, "disponible": True, "precio_tachado": 1889999, "imagen": IMG, "cuotas_sin_interes": 12}
        r = S.actualizar([self.base()], [], lambda p: lec, self.AHORA)
        p = r["productos"][0]
        self.assertEqual(p["imagen"], IMG)
        self.assertEqual(p["precio_tachado"], 1889999)
        self.assertEqual(p["cuotas_sin_interes"], 12)
        self.assertIn("MLA80242025: foto nueva", r["cambios"])

    def test_sin_dato_nuevo_se_borran_tachado_y_cuotas_y_queda_la_foto(self):
        viejo = self.base(imagen=IMG, precio_tachado=1889999, cuotas_sin_interes=12)
        lec = {"precio": 1599999, "disponible": True, "precio_tachado": None, "imagen": None, "cuotas_sin_interes": None}
        p = S.actualizar([viejo], [], lambda p: lec, self.AHORA)["productos"][0]
        self.assertEqual(p["imagen"], IMG)
        self.assertNotIn("precio_tachado", p)
        self.assertNotIn("cuotas_sin_interes", p)

    def test_el_campo_cuotas_se_conserva_en_el_json(self):
        self.assertIn("cuotas_sin_interes", S.CAMPOS)


class TestTarjeta(unittest.TestCase):
    def test_porcentaje_solo_de_descuento_pct_y_cuotas_solo_si_hay_dato(self):
        src = (FRONT / "components" / "TarjetaTop.tsx").read_text(encoding="utf-8")
        self.assertIn("const off = descuentoPct(p)", src)
        self.assertEqual(len(re.findall(r"%", re.sub(r"/\*.*?\*/", "", src, flags=re.S))), 2)
        self.assertIn("{off !== null && (", src)
        self.assertIn("{p.cuotas_sin_interes && (", src)
        self.assertIn("{p.cuotas_sin_interes} cuotas sin interés", src)
        self.assertIn("textoVisto(p.leido_en)", src)
        self.assertIn("Ver oferta en Mercado Libre", src)
        self.assertNotIn("18 cuotas", src)

    def test_foto_grande_en_celular(self):
        src = (FRONT / "components" / "TarjetaTop.tsx").read_text(encoding="utf-8")
        self.assertIn("h-56 w-full", src)  # foto a todo el ancho en celular
        self.assertIn("miniaturaML(p.imagen, 'media')", src)

    def test_notebooks_y_celulares_toman_la_foto_de_lo_mas_vendido(self):
        src = (FRONT / "lib" / "lo-mas-vendido-datos.ts").read_text(encoding="utf-8")
        self.assertIn("async function conFotos(", src)
        cuerpo = src.split("async function conFotos(")[1].split("\n}\n")[0]
        self.assertNotIn("precio_tachado", cuerpo)
        self.assertNotIn("cuotas_sin_interes", cuerpo)


def _node(js: str):
    codigo = f"import * as m from {json.dumps(LISTA_TS.as_uri())};\n{js}"
    r = subprocess.run([NODE, "--input-type=module", "-e", codigo], capture_output=True, text=True, encoding="utf-8", timeout=60)
    assert r.returncode == 0, r.stderr
    return json.loads(r.stdout.strip().splitlines()[-1])


@pytest.mark.skipif(NODE is None, reason="node no disponible")
class TestTs(unittest.TestCase):
    def test_descuento_pct(self):
        r = _node("console.log(JSON.stringify([m.descuentoPct({precio: 1599999, precio_tachado: 1889999}),"
                  " m.descuentoPct({precio: 100}), m.descuentoPct({precio: 100, precio_tachado: 90}),"
                  " m.descuentoPct({precio: 1000, precio_tachado: 1004})]));")
        self.assertEqual(r, [15, None, None, None])

    def test_cuotas_validadas(self):
        base = {"id": "MLA80242025", "titulo": "Consola Nintendo Switch 2", "categoria": "Consolas", "precio": 1599999,
                "url": "https://www.mercadolibre.com.ar/p/MLA80242025", "leido_en": "2026-12-14T09:16:00-03:00", "orden": 1}
        casos = [dict(base, cuotas_sin_interes=12), dict(base, cuotas_sin_interes=99), dict(base, cuotas_sin_interes="12")]
        js = (f"const ahora = new Date('2026-12-15T12:00:00-03:00');"
              f"console.log(JSON.stringify({json.dumps(casos)}.map(c => m.validarProducto(c, ahora)?.cuotas_sin_interes ?? null)));")
        self.assertEqual(_node(js), [12, None, None])
