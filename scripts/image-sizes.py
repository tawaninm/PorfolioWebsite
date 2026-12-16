"""Write width and height of every picture used in src to src/data/image-sizes.json, so pages keep their layout while pictures load.
Run after adding a picture: python scripts/image-sizes.py"""
import json
import re
from pathlib import Path
from urllib.parse import unquote

from PIL import Image

root = Path(__file__).resolve().parent.parent
text = "\n".join(f.read_text(encoding="utf-8") for f in (root / "src").rglob("*.ts*"))
used = set(re.findall(r"/(?:images|projects)/[^\"'`\n]+?\.(?:png|jpe?g|webp|gif|avif)", text, re.I))
used |= {f"/images/gallery/{f}" for f in re.findall(r'gallery\("([^"]+)"\)', text)}
sizes = {}
for src in sorted(used):
    with Image.open(root / "public" / unquote(src).lstrip("/")) as im:
        sizes[src] = im.size
(root / "src/data/image-sizes.json").write_text(json.dumps(sizes, ensure_ascii=False, indent=0) + "\n", encoding="utf-8")
print(len(sizes), "pictures")
