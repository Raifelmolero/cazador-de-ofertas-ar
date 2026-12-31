"""Suma los links de frontend/data/links-nuevos.txt a links-manuales.json, sin pisar los demás.

Uso: python tools/sumar_links_nuevos.py
Cada renglón: id del producto (o la dirección de la publicación) y el link meli.la pegado tal cual.
No abre ni genera nada en Mercado Libre.
"""
import json
import re
import sys
from pathlib import Path

DATOS = Path(__file__).resolve().parents[1] / "frontend" / "data"
RE_ID = re.compile(r"MLA(U?)-?(\d{5,14})")
RE_LINK = re.compile(r"https://meli\.la/[A-Za-z0-9]{4,20}")


def leer(texto):
    """({id: link}, errores). Los renglones vacíos y los que empiezan con # no cuentan."""
    links, errores = {}, []
    for n, renglon in enumerate(texto.splitlines(), 1):
        renglon = renglon.strip()
        if not renglon or renglon.startswith("#"):
            continue
        partes = renglon.split()
        ident = RE_ID.search(partes[0])
        if len(partes) != 2 or not ident or not RE_LINK.fullmatch(partes[1]):
            errores.append(f"renglón {n}: tiene que ser «id link»: {renglon}")
            continue
        clave = f"MLA{ident.group(1)}{ident.group(2)}"
        if links.get(clave, partes[1]) != partes[1]:
            errores.append(f"renglón {n}: {clave} ya tiene otro link más arriba")
        links[clave] = partes[1]
    return links, errores


def sumar(actuales, guardados, nuevos):
    """Lista de links-manuales con los nuevos. Nombre y dirección salen del producto ya conocido."""
    conocidos = {p["id"]: p for p in guardados + actuales}
    salida = {p["id"]: p for p in actuales}
    for clave, link in nuevos.items():
        base = conocidos.get(clave, {})
        salida[clave] = {"id": clave, "nombre": base.get("nombre", ""),
                         "url": base.get("url", f"https://articulo.mercadolibre.com.ar/{clave.replace('MLA', 'MLA-', 1)}-_JM"),
                         "link": link}
    return list(salida.values())


def _productos(nombre):
    return json.loads((DATOS / nombre).read_text(encoding="utf-8"))["productos"]


def main():
    nuevos, errores = leer((DATOS / "links-nuevos.txt").read_text(encoding="utf-8-sig"))
    for e in errores:
        print("ERROR", e)
    if errores:
        sys.exit("No se cargó nada: corregí esos renglones y volvé a correrlo.")
    todos = sumar(_productos("links-manuales.json"), _productos("links-extension.json"), nuevos)
    (DATOS / "links-manuales.json").write_text(
        json.dumps({"productos": todos}, ensure_ascii=False, indent=1) + "\n", encoding="utf-8", newline="\n")
    print(f"{len(nuevos)} links sumados. Total: {len(todos)} productos.")


if __name__ == "__main__":
    main()
