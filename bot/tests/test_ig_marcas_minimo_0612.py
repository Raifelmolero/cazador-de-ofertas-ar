"""6/12/2026: marcas excluidas y «mínimo histórico» bloqueados en todos los
caminos que publican en IG / FB / Threads (no solo en la corrida del bot)."""
import json
import sys
from pathlib import Path

import pytest

BOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(BOT))
sys.path.insert(0, str(BOT / "tools"))
import cazador_bot as bot  # noqa: E402
import post_texto  # noqa: E402
from marcas import chequear_publicable  # noqa: E402

# Excepción 17/12/2026 (pedido del dueño): HP, Hewlett, Omen, Victus, Omnibook y Vivobook YA PUEDEN publicarse.
# Solo siguen excluidas BGH y Likon.
EXCLUIDAS = ["Smart TV BGH 50 4K", "Aire Acondicionado Likon 3000f", "Heladera BGH No Frost"]
PERMITIDAS = ["Notebook HP Victus 15 Ryzen 7", "Notebook Asus Vivobook 15 i5", "Notebook Hp 255 G10",
              "Notebook Gamer OMEN 16", "HP OmniBook 3"]


def deal(title, **kw):
    return {"id": title, "title": title, "price_cur": 900_000, "price_prev": 1_200_000,
            "discount": 25, "img": "https://http2.mlstatic.com/x.jpg", "hist_low": True, **kw}


@pytest.mark.parametrize("t", EXCLUIDAS)
def test_publicadores_compartidos_rechazan_marcas_excluidas(t):
    d = deal(t)
    with pytest.raises(ValueError):
        bot.ig_publish(d, "u", "tok", dry=True)
    with pytest.raises(ValueError):
        bot.publish_threads(d, "https://x", "u", "tok", dry=True)
    with pytest.raises(ValueError):
        bot.publish_facebook(d, "https://x", "p", "tok", dry=True)
    with pytest.raises(ValueError):
        bot.publish_reel(d, "u", "tok", dry=True)
    assert bot.publish_story(d, "u", "tok", dry=True) is False


@pytest.mark.parametrize("t", PERMITIDAS)
def test_hp_y_similares_ya_no_se_bloquean(t):
    chequear_publicable(t)  # excepción 17/12/2026: no levanta


def test_special_post_con_caption_propio_tambien_se_frena():
    # special_post.py arma el deal desde JSON y le pasa caption propio a ig_publish
    with pytest.raises(ValueError):
        bot.ig_publish(deal("Taladro Bosch"), "u", "tok", dry=True, caption="Mirá este Smart TV BGH")
    with pytest.raises(ValueError):
        bot.publish_threads({}, "", "u", "tok", dry=True, caption="MÍNIMO HISTÓRICO hoy", text_only=True)


def test_hp_como_unidad_no_se_bloquea():
    for t in ("Compresor 7.5 HP", "Motor 1/2 HP trifásico", "Bomba 1hp"):
        chequear_publicable(t)  # no levanta


def test_post_texto_rechaza_marca_y_minimo(tmp_path, monkeypatch):
    monkeypatch.setattr(post_texto, "DIR", tmp_path)
    (tmp_path / "a.json").write_text(json.dumps({"facebook": "Hoy el BGH está barato"}), encoding="utf-8")
    (tmp_path / "b.json").write_text(json.dumps({"threads": "Está en su mínimo histórico"}), encoding="utf-8")
    (tmp_path / "c.json").write_text(json.dumps({"facebook": "Compresor 7.5 HP a buen precio"}), encoding="utf-8")
    for n in ("a.json", "b.json"):
        with pytest.raises(ValueError):
            post_texto.cargar(n)
    assert post_texto.cargar("c.json")


def test_cierre_reel_frena_marca_pasada_a_mano():
    import argparse
    import cierre_reel
    args = argparse.Namespace(deal_id=None, titulo="Smart TV BGH 50", precio="900000",
                              antes=None, imagen="x.jpg", buscar=None)
    with pytest.raises(SystemExit):
        cierre_reel.resolver_producto(args)


def test_kit_stories_saltea_placa_de_marca_excluida(tmp_path, monkeypatch, capsys):
    import enviar_kit_stories as kit
    carpeta = tmp_path / "docs" / "stories-kit" / "s"
    carpeta.mkdir(parents=True)
    (carpeta / "ok.png").write_bytes(b"x")
    (carpeta / "bgh.png").write_bytes(b"x")
    (carpeta / "kit.json").write_text(json.dumps([
        {"archivo": "ok.png", "cuando": "hoy", "link": "cazadordeofertas.com.ar", "sticker": "Ver"},
        {"archivo": "bgh.png", "cuando": "hoy", "link": "cazadordeofertas.com.ar/tv-bgh", "sticker": "Ver"},
    ]), encoding="utf-8")
    monkeypatch.setattr(kit, "RAIZ", tmp_path)
    assert kit.main(["s", "--dry"]) == 0
    out = capsys.readouterr().out
    assert "[DRY] ok.png" in out and "[DRY] bgh.png" not in out


def test_captions_ig_fb_sin_minimo_historico():
    d = deal("Colchon Piero 2 plazas")
    for _ in range(20):  # los hooks son aleatorios
        for cap in (bot.ig_caption(d), bot.fb_caption(d, "https://x")):
            assert "mínimo histórico" not in cap.lower() and "minimo historico" not in cap.lower()


def test_placas_de_ig_sin_minimo_historico():
    fuentes = [BOT / "story.py", BOT / "reel.py", BOT / "tools" / "destacadas.py",
               BOT / "tools" / "cierre_reel.py"]
    for f in fuentes:
        codigo = f.read_text(encoding="utf-8")
        # solo strings que se dibujan: «MÍNIMO HISTÓRICO» en mayúsculas no puede estar
        assert "MÍNIMO HISTÓRICO" not in codigo and "MINIMO HISTORICO" not in codigo, f.name
