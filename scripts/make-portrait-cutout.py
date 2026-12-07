"""
Build / feather public/portrait/antora-cutout.webp.

Usage (from repo root):
  pip install pillow
  # Optional for full rembg rebuild: pip install rembg onnxruntime

  # Prefer hand-cut Photoroom / existing cutout - feather only:
  python scripts/make-portrait-cutout.py --feather-only

  # Or rembg from the JPEG source:
  python scripts/make-portrait-cutout.py --source public/portrait/antora-original.jpg

Pipeline on the alpha channel (scaled to image height vs 1600 px):
  1) erode alpha by ~1 px at 1600 px height
  2) Gaussian blur alpha with sigma ~1.0 px at 1600 px height
  3) decontaminate: semi-transparent pixels take RGB from nearest opaque pixel
Exports 1x and 2x WebP (quality 90, alpha_quality 100).
"""

from __future__ import annotations

import argparse
from pathlib import Path

from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
PORTRAIT = ROOT / "public" / "portrait"
OUT_2X = PORTRAIT / "antora-cutout.webp"
OUT_1X = PORTRAIT / "antora-cutout-1x.webp"
HAND_CUTOUTS = [
    PORTRAIT / "antora-original-Photoroom.png",
    PORTRAIT / "antora-cutout.webp",
]
DEFAULT_SOURCES = [
    PORTRAIT / "antora-original.jpg",
    PORTRAIT / "antora-resized.jpg",
]


def _scale_for_height(height: int, value_at_1600: float) -> float:
    return max(value_at_1600 * (height / 1600.0), 0.5)


def erode_alpha(alpha: Image.Image, px: float) -> Image.Image:
    steps = max(1, int(round(px)))
    out = alpha
    for _ in range(steps):
        out = out.filter(ImageFilter.MinFilter(3))
    return out


def feather_alpha(alpha: Image.Image, sigma: float) -> Image.Image:
    # Pillow GaussianBlur radius ≈ sigma.
    return alpha.filter(ImageFilter.GaussianBlur(radius=max(0.5, sigma)))


def decontaminate(rgba: Image.Image) -> Image.Image:
    """Replace RGB on translucent pixels with nearest fully-opaque colour."""
    try:
        import numpy as np
    except ImportError:
        return _decontaminate_pil(rgba)

    arr = np.array(rgba.convert("RGBA"), dtype=np.uint8)
    h, w = arr.shape[:2]
    alpha = arr[:, :, 3]
    opaque = alpha >= 250
    if not opaque.any():
        return rgba.convert("RGBA")

    # Distance to nearest opaque pixel + indices of that pixel.
    # Pure-numpy Chamfer-style two-pass approximate EDT for indices.
    inf = h + w + 1
    dist = np.full((h, w), inf, dtype=np.int32)
    iy = np.zeros((h, w), dtype=np.int32)
    ix = np.zeros((h, w), dtype=np.int32)
    ys, xs = np.where(opaque)
    dist[ys, xs] = 0
    iy[ys, xs] = ys
    ix[ys, xs] = xs

    # Forward pass
    for y in range(h):
        for x in range(w):
            if dist[y, x] == 0:
                continue
            best = dist[y, x]
            by, bx = iy[y, x], ix[y, x]
            if y > 0 and dist[y - 1, x] + 1 < best:
                best = dist[y - 1, x] + 1
                by, bx = iy[y - 1, x], ix[y - 1, x]
            if x > 0 and dist[y, x - 1] + 1 < best:
                best = dist[y, x - 1] + 1
                by, bx = iy[y, x - 1], ix[y, x - 1]
            dist[y, x] = best
            iy[y, x], ix[y, x] = by, bx

    # Backward pass
    for y in range(h - 1, -1, -1):
        for x in range(w - 1, -1, -1):
            best = dist[y, x]
            by, bx = iy[y, x], ix[y, x]
            if y + 1 < h and dist[y + 1, x] + 1 < best:
                best = dist[y + 1, x] + 1
                by, bx = iy[y + 1, x], ix[y + 1, x]
            if x + 1 < w and dist[y, x + 1] + 1 < best:
                best = dist[y, x + 1] + 1
                by, bx = iy[y, x + 1], ix[y, x + 1]
            dist[y, x] = best
            iy[y, x], ix[y, x] = by, bx

    semi = (alpha > 0) & (alpha < 250)
    arr[semi, 0] = arr[iy[semi], ix[semi], 0]
    arr[semi, 1] = arr[iy[semi], ix[semi], 1]
    arr[semi, 2] = arr[iy[semi], ix[semi], 2]
    # Always zero RGB on fully transparent pixels (no fringe colour leaks).
    clear = alpha == 0
    arr[clear, 0] = 0
    arr[clear, 1] = 0
    arr[clear, 2] = 0
    return Image.fromarray(arr, "RGBA")


def _decontaminate_pil(rgba: Image.Image) -> Image.Image:
    rgba = rgba.convert("RGBA")
    px = rgba.load()
    w, h = rgba.size
    filled = [[False] * w for _ in range(h)]
    color = [[(0, 0, 0)] * w for _ in range(h)]
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a >= 250:
                filled[y][x] = True
                color[y][x] = (r, g, b)
            elif a == 0 and (r or g or b):
                px[x, y] = (0, 0, 0, 0)

    changed = True
    while changed:
        changed = False
        for y in range(h):
            for x in range(w):
                if filled[y][x]:
                    continue
                r, g, b, a = px[x, y]
                if a == 0:
                    continue
                for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
                    if 0 <= nx < w and 0 <= ny < h and filled[ny][nx]:
                        color[y][x] = color[ny][nx]
                        filled[y][x] = True
                        px[x, y] = (*color[y][x], a)
                        changed = True
                        break
    return rgba


def process_cutout(rgba: Image.Image) -> Image.Image:
    rgba = rgba.convert("RGBA")
    _r, _g, _b, a = rgba.split()
    h = rgba.size[1]
    erode_px = _scale_for_height(h, 1.0)
    sigma = _scale_for_height(h, 1.0)
    a = erode_alpha(a, erode_px)
    a = feather_alpha(a, sigma)
    feathered = Image.merge("RGBA", (_r, _g, _b, a))
    return decontaminate(feathered)


def save_variants(rgba: Image.Image) -> None:
    PORTRAIT.mkdir(parents=True, exist_ok=True)
    rgba.save(OUT_2X, "WEBP", quality=90, method=6, exact=True, alpha_quality=100)
    w, h = rgba.size
    one_x = rgba.resize((max(1, w // 2), max(1, h // 2)), Image.Resampling.LANCZOS)
    one_x.save(OUT_1X, "WEBP", quality=90, method=6, exact=True, alpha_quality=100)
    print(f"wrote 2x {OUT_2X} ({OUT_2X.stat().st_size} bytes, {rgba.size})")
    print(f"wrote 1x {OUT_1X} ({OUT_1X.stat().st_size} bytes, {one_x.size})")


def remove_background(source: Path) -> Image.Image:
    from rembg import new_session, remove

    session = new_session("u2net")
    raw = Image.open(source).convert("RGBA")
    cut = remove(
        raw,
        session=session,
        alpha_matting=True,
        alpha_matting_foreground_threshold=240,
        alpha_matting_background_threshold=10,
        alpha_matting_erode_size=4,
    )
    return cut.convert("RGBA")


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", type=Path, default=None)
    parser.add_argument(
        "--feather-only",
        action="store_true",
        help="Feather a hand-made / existing cutout (Photoroom or current webp).",
    )
    parser.add_argument(
        "--clean-only",
        action="store_true",
        help="Alias for --feather-only on the current webp.",
    )
    args = parser.parse_args()

    if args.feather_only or args.clean_only:
        src = None
        if args.clean_only and OUT_2X.exists():
            src = OUT_2X
        else:
            src = next((p for p in HAND_CUTOUTS if p.exists()), None)
        if src is None:
            raise SystemExit("No hand cutout found to feather.")
        print(f"feathering {src}")
        # Reload from Photoroom when present so we don't feather a prior export twice.
        if not args.clean_only:
            photo = PORTRAIT / "antora-original-Photoroom.png"
            if photo.exists():
                src = photo
                print(f"using hand cutout {src}")
        cut = process_cutout(Image.open(src))
        save_variants(cut)
        print("Review hair edges on all four themes plus white/black.")
        return

    source = args.source
    if source is None:
        source = next((p for p in DEFAULT_SOURCES if p.exists()), None)
    if source is None or not source.exists():
        raise SystemExit(
            "No source photo found. Place antora-original.jpg under "
            "public/portrait/ or pass --source / --feather-only."
        )

    cut = process_cutout(remove_background(source))
    save_variants(cut)
    print(f"built from {source}")
    print("Review hair edges before accepting this cutout as final.")


if __name__ == "__main__":
    main()
