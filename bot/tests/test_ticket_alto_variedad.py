"""Ranking de ticket alto, variedad de categoría en IG y captions con gancho."""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import cazador_bot as bot  # noqa: E402


def deal(title, price=200_000, **kw):
    return {"id": title, "title": title, "price_cur": price,
            "price_prev": price * 2, "discount": 50, **kw}


def test_colchon_y_herramienta_suben_contra_mismo_precio_sin_plus():
    base = bot.ganancia_esperada(deal("Colchon Piero 2 plazas"))
    sin = bot.ganancia_esperada(deal("Colchon Piero 2 plazas")) / bot.categoria_plus("Colchon Piero")
    assert base > sin
    assert bot.categoria_plus("Taladro percutor Bosch") == 1.25
    assert bot.categoria_plus("Sommier 2 plazas") == 1.25
    assert bot.categoria_plus("Aire acondicionado split inverter") == 1.15
    assert bot.categoria_plus("Heladera No Frost") == 1.15
    assert bot.categoria_plus("Parlante bluetooth") == 1.0


def test_colchon_15pct_supera_a_heladera_de_mismo_precio():
    assert bot.ganancia_esperada(deal("Colchon resortes 2 plazas", 500_000)) > \
        bot.ganancia_esperada(deal("Heladera No Frost 400L", 500_000))


def _log(tmp_path, titulos, ch="ig"):
    p = tmp_path / "posts_log.jsonl"
    p.write_text("\n".join(
        json.dumps({"ts": "2026-10-04T10:00:00+00:00", "ch": ch, "title": t}) for t in titulos
    ), encoding="utf-8")
    return p


def test_categorias_recientes_solo_ig_y_reel(tmp_path):
    p = tmp_path / "l.jsonl"
    filas = [("telegram", "Colchon A"), ("ig", "Taladro B"), ("reel", "Sommier C"), ("threads", "Aire acondicionado")]
    p.write_text("\n".join(json.dumps({"ts": "x", "ch": c, "title": t}) for c, t in filas), encoding="utf-8")
    assert bot.categorias_recientes_ig(path=p) == [bot.categoria_clave("Taladro B"), bot.categoria_clave("Sommier C")]


def test_estrella_no_repite_categoria_mas_de_dos_en_seis(tmp_path):
    p = _log(tmp_path, ["Colchon A", "Colchon B", "Taladro X", "Parlante"])
    rec = bot.categorias_recientes_ig(path=p)
    lote = [deal("Colchon Nuevo"), deal("Heladera No Frost"), deal("Taladro Dos")]
    # colchon y sommier son la misma familia (2 colchones ya en la ventana) -> salta
    out = bot.elegir_estrella(lote, rec)
    assert out[0]["title"] == "Heladera No Frost"
    assert sorted(d["title"] for d in out) == sorted(d["title"] for d in lote)


def test_estrella_mantiene_orden_si_no_hay_saturacion():
    lote = [deal("Colchon Nuevo"), deal("Heladera")]
    assert bot.elegir_estrella(lote, [])[0]["title"] == "Colchon Nuevo"


def test_estrella_todas_saturadas_sin_pool_no_rompe():
    rec = [bot.categoria_clave("Colchon")] * 2
    lote = [deal("Colchon uno"), deal("Sommier dos")]
    assert bot.elegir_estrella(lote, rec) == lote  # sin nada más para publicar


NOTEBOOKS = ["Notebook Lenovo IdeaPad Slim 3 Ryzen 5", "Notebook ASUS TUF Gaming F15 i5",
             "Apple MacBook Air M2 13", "Notebook 2 en 1 Lenovo táctil 8gb",
             "Ultrabook Samsung Galaxy Book 4", "Laptop Acer Aspire 5",
             "Convertible 2-en-1 Intel Core i5 16gb ssd"]


def test_todas_las_notebooks_son_una_sola_familia():
    for t in NOTEBOOKS:
        assert bot.categoria_clave(t) == "notebook", t


def test_familias_fijas_celular_tv_monitor_consola():
    casos = {
        "celular": ["Celular Samsung Galaxy A55 256gb", "Apple iPhone 15 128 GB", "Smartphone Motorola Moto G85",
                    "Samsung Galaxy S24 Ultra"],
        "tv": ["Smart TV Samsung 55 4K", "Televisor Philips 43 Full HD", "TCL 50\" Google TV"],
        "monitor": ["Monitor LG UltraGear 27 144hz", "Monitor Gamer Samsung Odyssey G5"],
        "consola": ["Consola PlayStation 5 Slim", "Nintendo Switch OLED", "Xbox Series S 512gb", "Sony PS5 Digital"],
    }
    for fam, titulos in casos.items():
        for t in titulos:
            assert bot.categoria_clave(t) == fam, t
    # «2 en 1» sin señales de compu no es notebook
    assert bot.categoria_clave("Aspiradora 2 en 1 de mano") != "notebook"


def test_con_una_notebook_en_la_ventana_no_elige_otra():
    rec = [bot.categoria_clave(t) for t in
           ["Notebook Lenovo IdeaPad", "Colchon Piero", "Smart TV 50", "Taladro Bosch", "Heladera No Frost"]]
    lote = [deal("Notebook ASUS TUF Gaming"), deal("Apple MacBook Air"), deal("Celular Motorola Moto G85")]
    assert bot.elegir_estrella(lote, rec)[0]["title"] == "Celular Motorola Moto G85"


def test_nunca_dos_seguidas_de_la_misma_familia():
    rec = [bot.categoria_clave("Celular Samsung Galaxy A15")]
    lote = [deal("Apple iPhone 15"), deal("Smart TV Samsung 55")]
    assert bot.elegir_estrella(lote, rec)[0]["title"] == "Smart TV Samsung 55"


def test_lote_saturado_sale_del_pool_amplio():
    rec = [bot.categoria_clave("Notebook Lenovo IdeaPad")]
    lote = [deal(t) for t in NOTEBOOKS[:3]]
    pool = [deal(NOTEBOOKS[3]),                                   # otra notebook: saturada
            deal("Notebook HP Victus 15"),                          # excluida y notebook
            deal("Consola PlayStation 5", inflada=True),            # inflada
            deal("Smart TV BGH 50 4K"),                             # marca excluida
            deal("Colchon Piero 2 plazas"),                         # la buena
            deal("Monitor LG 27")]
    out = bot.elegir_estrella(lote, rec, pool)
    assert out[0]["title"] == "Colchon Piero 2 plazas"
    assert len(out) == len(lote)
    assert out[1:] == lote[:-1]


def test_lote_de_una_sola_notebook_saturada_se_reemplaza():
    rec = [bot.categoria_clave("Notebook Lenovo IdeaPad")]
    out = bot.elegir_estrella([deal("Apple MacBook Air")], rec, [deal("Taladro Bosch")])
    assert [d["title"] for d in out] == ["Taladro Bosch"]


def test_producto_sin_familia_nunca_se_limita():
    assert bot.categoria_clave("Parlante bluetooth") is None
    assert bot.elegir_estrella([deal("Parlante bluetooth")], [None, None, None])[0]["title"] == "Parlante bluetooth"


ALTOS = [900_000, 1_500_000, 450_000, 700_000]


def test_tras_cuatro_altos_toca_ticket_bajo_con_buen_descuento():
    rec = [bot.categoria_clave(t) for t in ["Smart TV 55", "Colchon Piero", "Heladera No Frost", "Taladro Bosch"]]
    lote = [deal("Aire acondicionado split inverter", 900_000), deal("Lavarropas Drean 8kg", 700_000)]
    pool = [deal("Pava electrica acero", 40_000, discount=15),       # bajo pero descuento flojo
            deal("Notebook Lenovo IdeaPad", 60_000, discount=45),   # bajo, notebook libre
            deal("Mochila urbana", 35_000, discount=50),            # el mejor descuento
            deal("Freidora de aire", 70_000, discount=40)]
    out = bot.elegir_estrella(lote, rec, pool, ALTOS)
    assert out[0]["title"] == "Mochila urbana"
    assert len(out) == len(lote)


def test_sin_bajo_valido_no_fuerza_y_va_ticket_alto():
    lote = [deal("Aire acondicionado split inverter", 900_000)]
    pool = [deal("Pava electrica", 40_000, discount=10)]
    assert bot.elegir_estrella(lote, [], pool, ALTOS)[0]["title"] == "Aire acondicionado split inverter"


def test_con_bajo_reciente_prioriza_alto_variado_y_no_otra_notebook():
    rec = [bot.categoria_clave(t) for t in ["Notebook ASUS TUF", "Colchon Piero", "Taladro Bosch", "Mochila"]]
    precios = [1_200_000, 500_000, 300_000, 35_000]  # el último fue ticket bajo
    lote = [deal("Apple MacBook Air", 1_800_000), deal("Mochila urbana", 30_000, discount=50),
            deal("Smart TV Samsung 55", 800_000)]
    assert bot.elegir_estrella(lote, rec, [], precios)[0]["title"] == "Smart TV Samsung 55"


def test_ticket_bajo_respeta_familia_consecutiva_y_tope_de_notebooks():
    rec = [bot.categoria_clave(t) for t in ["Notebook Lenovo", "Colchon", "Heladera", "Freidora de aire"]]
    pool = [deal("Freidora de aire 4L", 50_000, discount=60),      # misma familia que la anterior
            deal("Laptop chiquita", 70_000, discount=55),          # notebook ya en la ventana
            deal("Auriculares bluetooth", 20_000, discount=35)]
    out = bot.elegir_estrella([deal("Smart TV 50", 600_000)], rec, pool, ALTOS)
    assert out[0]["title"] == "Auriculares bluetooth"


def test_precios_recientes_ig_lee_solo_ig_y_reel(tmp_path):
    p = tmp_path / "l.jsonl"
    filas = [("telegram", 10), ("ig", 900_000), ("reel", 30_000), ("facebook", 5)]
    p.write_text("\n".join(json.dumps({"ch": c, "title": "x", "price": v}) for c, v in filas), encoding="utf-8")
    assert bot.precios_recientes_ig(path=p) == [900_000, 30_000]
    assert not bot.toca_ticket_bajo([900_000, 30_000])
    assert bot.toca_ticket_bajo(ALTOS)


def test_ig_primera_linea_lleva_precio_sin_porcentaje():
    d = deal("Colchon Piero 2 plazas", 300_000)
    d["price_prev"], d["discount"] = 600_000, 50
    primera = bot.ig_caption(d).splitlines()[0]
    assert "%" not in primera and bot.fmt_price(300_000) in primera


def test_ig_link_de_bio_antes_que_telegram_y_sin_arroba():
    cap = bot.ig_caption(deal("Colchon Piero"))
    assert cap.index("cazadordeofertas.com.ar/ig") < cap.index("t.me/")
    assert "@" not in cap


def test_threads_primera_linea_lleva_precio_sin_porcentaje_y_cabe():
    d = deal("Taladro Percutor", 90_000)
    cap = bot.th_caption(d, "https://cazadordeofertas.com.ar/x")
    primera = cap.splitlines()[0]
    assert "%" not in primera and bot.fmt_price(90_000) in primera
    assert len(cap) <= 500
