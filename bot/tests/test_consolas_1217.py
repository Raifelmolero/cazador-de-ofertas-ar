"""Consolas 17/12: Switch 2 + Mario Kart World y PS5 Slim releídas en la ficha viva (22:39 y 22:41).

- Precio PÚBLICO (nunca el «Mejor precio» del cupón de la cuenta: Switch 2 mostraba $1.349.999 a la cuenta lectora).
- Cuotas solo con la redacción de la ficha; la ficha de hoy NO mostraba «18 cuotas sin interés» ni vigencia al 19/12.
- La portada y /lo-mas-vendido leen el mismo JSON: el destacado de la portada no lleva cuotas sin interés.
"""
import json
import re
from pathlib import Path

FRONT = Path(__file__).resolve().parents[2] / "frontend"
DATOS = json.loads((FRONT / "data" / "lo-mas-vendido.json").read_text(encoding="utf-8"))
POR_ID = {p["id"]: p for p in DATOS["productos"]}
PAGINA = (FRONT / "app" / "consolas-para-regalar-en-navidad" / "page.tsx").read_text(encoding="utf-8")


def test_switch2_mario_kart_precio_publico_y_hora():
    p = POR_ID["MLA80242025"]
    assert p["precio"] == 1599999
    assert p["leido_en"] == "2026-12-18T07:59:00-03:00"  # relectura 18/12; el texto fijo de la página sigue con la del 17/12 hasta el próximo deploy
    assert "precio_tachado" not in p  # el tachado de la lectura del 14/12 no se vio hoy
    assert "266.666,50" in p["nota"]


def test_ps5_precio_publico_y_hora():
    p = POR_ID["MLA63094251"]
    assert p["precio"] == 2199999  # «En cuotas» de la ficha; el 5 por ciento en 1 cuota es otro medio de pago
    assert p["leido_en"] == "2026-12-18T08:03:00-03:00"
    assert "245.621,64" in p["nota"]


def test_ningun_precio_es_el_del_cupon_de_cuenta():
    for p in DATOS["productos"]:
        assert p["precio"] not in (1349999, 1599999 - 100000, 2199999 - 100000), p["id"]


def test_sin_cuotas_sin_interes_ni_vigencia_inventada():
    assert not any("cuotas_sin_interes" in p for p in DATOS["productos"] if p["id"] in ("MLA80242025", "MLA63094251"))
    cfg = json.loads((FRONT / "data" / "destacado-portada.json").read_text(encoding="utf-8"))
    assert "cuotas_sin_interes" not in cfg
    assert not re.search(r"sin inter[eé]s|19/12|1\.349\.999", PAGINA)


def test_pagina_no_hardcodea_lecturas_viejas():
    # 18/12: precio, cuotas, vendedor, entrega y hora salen del JSON (nota + leido_en); la página ya no fija la lectura del 17/12.
    assert "17/12" not in PAGINA and "22:39" not in PAGINA and "22:41" not in PAGINA
    assert "14/12 a las 09:16" not in PAGINA and "14/12 a las 07:35" not in PAGINA
    assert "const FICHA" not in PAGINA and "266.666,50" not in PAGINA and "246.024" not in PAGINA
    assert "citaDeNota(mk, 'cuotas')" in PAGINA and "diaHora(p.leido_en)" in PAGINA


def test_datos_del_json_de_las_tres_consolas_son_de_hoy():
    for i in ("MLA80242025", "MLA49200061", "MLA63094251"):
        assert POR_ID[i]["leido_en"].startswith("2026-12-18T"), i
        assert "Llegaba" in POR_ID[i]["nota"], i
    # Releídas en Chrome el 18/12 entre las 09:27 y las 09:28: mismos precios públicos («En cuotas»)
    assert POR_ID["MLA49200061"]["precio"] == 1489000
    assert "GAME SENSE" in POR_ID["MLA49200061"]["nota"]
    assert "Casa del Audio" not in POR_ID["MLA63094251"]["nota"]  # el vendedor de la columna pública no es el del «Mejor precio» de la cuenta
