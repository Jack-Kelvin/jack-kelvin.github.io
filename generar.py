"""Genera la página web de Cardenas Group S.A.C.

Cómo usarlo:
    python generar.py

Lee los datos de datos.py, los une con plantilla/index.html y crea
la carpeta "sitio", que es la que se sube a GitHub.
Solo usa Python: no hay que instalar nada más.
"""
import json
import re
import shutil
import sys
import webbrowser
from html import escape
from pathlib import Path

sys.dont_write_bytecode = True   # lee siempre la última versión de datos.py

AQUI = Path(__file__).resolve().parent
PLANTILLA = AQUI / "plantilla" / "index.html"
RECURSOS = AQUI / "recursos"   # fotos, videos, íconos y letra
SITIO = AQUI / "sitio"         # resultado final


def cargar_datos():
    """Abre datos.py y, si tiene un error de escritura, dice en qué línea."""
    try:
        import datos
    except SyntaxError as error:
        print("Hay un error de escritura en datos.py")
        print(f"  Revisa la línea {error.lineno} y la anterior: suele faltar una coma o una comilla.")
        sys.exit(1)
    return datos


def hex_a_rgba(color, opacidad):
    """Convierte "#0d0a0a" en "rgba(13,10,10,.5)" para poder hacerlo transparente."""
    rojo, verde, azul = (int(color[i:i + 2], 16) for i in (1, 3, 5))
    return f"rgba({rojo},{verde},{azul},{opacidad})"


def revisar(datos):
    """Devuelve una lista con los problemas encontrados en los datos."""
    problemas = []
    for nombre, color in datos.COLORES.items():
        if not re.fullmatch(r"#[0-9a-fA-F]{6}", color):
            problemas.append(f'El color "{nombre}" debe tener # y 6 caracteres, como #0d0a0a.')

    archivos = [datos.FOTO]
    archivos += [h["icono"] for h in datos.HERRAMIENTAS]
    archivos += [p.get("imagen", "") for p in datos.PROGRAMAS]
    archivos += [p.get("archivo", "") for p in datos.PLANTILLAS]
    for grupo in (datos.PROYECTOS, datos.FONDOS.values()):
        for elemento in grupo:
            archivos += [elemento.get("foto", ""), elemento.get("video", "")]
    for archivo in sorted(set(archivos)):
        if archivo and not (RECURSOS / archivo).is_file():
            problemas.append(f'No encuentro "{archivo}" en la carpeta recursos.')
    return problemas


def crear_html(datos):
    """Reemplaza las marcas [[...]] de la plantilla por los datos reales."""
    html = PLANTILLA.read_text(encoding="utf-8")

    def reemplazar(marca):
        nombre, opacidad = marca.group(1), marca.group(2)
        if nombre in datos.COLORES:
            color = datos.COLORES[nombre]
            return hex_a_rgba(color, opacidad) if opacidad else color
        return escape(getattr(datos, nombre))

    return re.sub(r"\[\[(\w+)(?:\|([.\d]+))?\]\]", reemplazar, html)


def crear_datos_js(datos):
    """Convierte los datos de Python a JavaScript, que es lo que lee el navegador."""
    textos = ["whatsapp", "correo", "direccion", "portada", "nombre", "cargo", "foto",
              "perfil", "profesion", "formacion", "empresa", "ruc", "gerente", "inicio", "zona"]
    listas = ["herramientas", "servicios", "software", "programas", "proyectos", "guias",
              "instaladores", "cursos", "libros", "plantillas", "fondos"]
    todo = {clave: getattr(datos, clave.upper()) for clave in textos + listas}
    todo["preliminar"] = False
    aviso = "// Archivo creado por generar.py. Haz los cambios en datos.py.\n"
    return aviso + "const DATOS = " + json.dumps(todo, ensure_ascii=False, indent=2) + ";\n"


def generar():
    datos = cargar_datos()
    problemas = revisar(datos)
    if problemas:
        print("No se generó la página. Corrige esto en datos.py:")
        for problema in problemas:
            print("  -", problema)
        sys.exit(1)

    shutil.copytree(RECURSOS, SITIO, dirs_exist_ok=True)
    (SITIO / "index.html").write_text(crear_html(datos), encoding="utf-8")
    (SITIO / "datos.js").write_text(crear_datos_js(datos), encoding="utf-8")

    print("Página creada en:", SITIO)
    if "--sin-abrir" not in sys.argv:
        webbrowser.open((SITIO / "index.html").as_uri())


if __name__ == "__main__":
    generar()
