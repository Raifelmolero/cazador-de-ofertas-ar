"""Pasa los links pegados a mano (50-productos.txt) a frontend/data/links-manuales.json.

Uso: python tools/cargar_links_manuales.py "ruta/al/50-productos.txt"
No abre ni genera nada en Mercado Libre: solo copia lo que se pegó.
"""
import json
import re
import sys
from pathlib import Path

SALIDA = Path(__file__).resolve().parents[1] / "frontend" / "data" / "links-manuales.json"
RE_BLOQUE = re.compile(
    r"^(\d+)\) (.+?)[ \t]*\r?\n(https://\S+/(MLAU?)-(\d+)\S*)[ \t]*\r?\nLINK(\*?):[ \t]*(?:\r?\n[ \t]*(?=https?://))?(.*?)[ \t]*\r?$", re.M)
RE_LINK = re.compile(r"https://meli\.la/[A-Za-z0-9]{4,20}")


def leer(texto):
    """(productos con link válido, errores). Los que están sin completar se saltean."""
    productos, errores, vistos = [], [], {}
    for n, nombre, url, prefijo, numero, mismo, link in RE_BLOQUE.findall(texto):
        if not link:
            continue
        if not RE_LINK.fullmatch(link):
            errores.append(f"{n}) no es un link https://meli.la/…: {link}")
        elif link in vistos and not mismo:
            errores.append(f"{n}) repite el link del {vistos[link]})")
        else:
            vistos[link] = n
            productos.append({"id": f"{prefijo}{numero}", "nombre": nombre, "url": url, "link": link})
    return productos, errores


def main(ruta):
    productos, errores = leer(Path(ruta).read_text(encoding="utf-8-sig"))
    for e in errores:
        print("ERROR", e)
    if errores:
        sys.exit("No se cargó nada: corregí esas líneas y volvé a correrlo.")
    SALIDA.write_text(json.dumps({"productos": productos}, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"{len(productos)} links cargados en {SALIDA.name}")


if __name__ == "__main__":
    main(sys.argv[1])
