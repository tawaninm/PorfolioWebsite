"""Share pictures (og:image) for links on LinkedIn, Facebook and chat apps.

Each project banner and the home key art is cut to 1200x630 and saved as JPEG in public/og/,
because some sites do not read WebP share pictures.
Run from the project folder after a banner changes: python scripts/og-images.py
"""

from pathlib import Path

from PIL import Image, ImageOps

INK = Path("public/ink")
OUT = Path("public/og")
SIZE = (1200, 630)


def save(src: Path, name: str) -> None:
    with Image.open(src) as im:
        ImageOps.fit(im.convert("RGB"), SIZE, Image.LANCZOS).save(OUT / f"{name}.jpg", quality=82, optimize=True, progressive=True)


def main() -> None:
    OUT.mkdir(exist_ok=True)
    banners = sorted(INK.glob("b-*.webp"))
    for banner in banners:
        save(banner, banner.stem.removeprefix("b-"))
    save(INK / "m-key.webp", "home")
    print(f"{len(banners) + 1} share pictures in {OUT}")


if __name__ == "__main__":
    main()
