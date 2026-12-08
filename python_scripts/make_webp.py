"""
make_webp.py — Crée la version WebP de chaque photo de coureur (détourage, photo « fun », visage)
et de la photo d'équipe, à côté du PNG d'origine. Le site affiche les .webp (beaucoup plus légers).

Ne refait que ce qui manque ou ce dont le PNG a changé depuis (date de modification),
donc on peut le lancer à chaque fois sans coût.

Usage :
    python3 python_scripts/make_webp.py            # tout le dossier assets/imgs/team
    python3 python_scripts/make_webp.py --force    # tout reconvertir

Lancé automatiquement par la CI (.github/workflows/jekyll.yml) avant le build du site.
"""

import argparse
import glob
import os

from PIL import Image

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TEAM_DIR = os.path.join(BASE_DIR, "assets", "imgs", "team")

# dossier (ou motif) -> (hauteur max, largeur max, qualité)
RULES = [
    ("nobg/*.png", 800, None, 80),       # détourages : pleine hauteur, nets sur la fiche coureur
    ("fun/*.png", 800, None, 80),        # photos « fun » (survol à l'accueil)
    ("head/*.png", 200, None, 80),       # visages ronds (cartes, challenge)
    ("team_*.png", None, 1600, 82),      # photo d'équipe
]


def webp_path(png_path):
    return os.path.splitext(png_path)[0] + ".webp"


def needs_update(png_path, force=False):
    dst = webp_path(png_path)
    return force or not os.path.exists(dst) or os.path.getmtime(dst) < os.path.getmtime(png_path)


def convert(png_path, max_h=None, max_w=None, quality=80):
    """Écrit le .webp à côté du PNG et renvoie (octets PNG, octets WebP)."""
    with Image.open(png_path) as im:
        im.load()
        if im.mode not in ("RGBA", "RGB"):
            im = im.convert("RGBA")
        if max_h and im.height > max_h:
            im = im.resize((round(im.width * max_h / im.height), max_h), Image.LANCZOS)
        if max_w and im.width > max_w:
            im = im.resize((max_w, round(im.height * max_w / im.width)), Image.LANCZOS)
        dst = webp_path(png_path)
        im.save(dst, "WEBP", quality=quality, method=6)
    return os.path.getsize(png_path), os.path.getsize(dst)


def run(team_dir=TEAM_DIR, force=False):
    done = []
    for pattern, max_h, max_w, quality in RULES:
        for png in sorted(glob.glob(os.path.join(team_dir, pattern))):
            if needs_update(png, force):
                before, after = convert(png, max_h, max_w, quality)
                done.append((os.path.relpath(png, team_dir), before, after))
    return done


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__.split("\n")[1])
    parser.add_argument("--force", action="store_true", help="tout reconvertir")
    args = parser.parse_args()
    converted = run(force=args.force)
    for name, before, after in converted:
        print(f"[WEBP] {name} : {before // 1024} Ko -> {after // 1024} Ko")
    print(f"[WEBP] {len(converted)} image(s) convertie(s)")
