"""Crop the single 3x3 image sheet into the nine Alder & Ash slots.

Usage: python3 scripts/crop-alder-ash.py path/to/sheet.png
Cells are read left to right, top to bottom. A small inset trims the gutters.
"""
import sys
from pathlib import Path
from PIL import Image

NAMES = ["hero", "chef", "starter", "main", "dessert", "drinks", "private", "kitchen", "ingredients"]
OUT = Path(__file__).resolve().parent.parent / "public" / "images" / "alder-ash"

def main(src: str) -> None:
    im = Image.open(src).convert("RGB")
    w, h = im.size
    cw, ch = w / 3, h / 3
    inset = int(min(cw, ch) * 0.012)
    OUT.mkdir(parents=True, exist_ok=True)
    for i, name in enumerate(NAMES):
        r, c = divmod(i, 3)
        box = (int(c * cw) + inset, int(r * ch) + inset, int((c + 1) * cw) - inset, int((r + 1) * ch) - inset)
        tile = im.crop(box)
        tile.save(OUT / f"{name}.jpg", quality=88, optimize=True)
        print(name, tile.size)

if __name__ == "__main__":
    main(sys.argv[1])
