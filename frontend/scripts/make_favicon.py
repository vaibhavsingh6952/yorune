"""Generate the Yorune favicon.ico (multi-size) to match app/icon.svg.

Brand: burnt-orange gradient rounded square + cream "Y" monogram.
Run from frontend/: python3 scripts/make_favicon.py
"""
from PIL import Image, ImageDraw

S = 1024  # master size
ACCENT_TOP = (194, 94, 16)     # #c25e10
ACCENT_BOTTOM = (143, 65, 8)   # #8f4108
CREAM = (250, 247, 242, 255)   # #faf7f2


def pt(x: float, y: float) -> tuple[float, float]:
    return (x * S / 64, y * S / 64)


def main() -> None:
    # Diagonal-ish gradient (top-left lighter -> bottom-right darker).
    grad = Image.new("RGBA", (S, S))
    gd = ImageDraw.Draw(grad)
    for i in range(S):
        t = i / (S - 1)
        c = tuple(round(a + (b - a) * t) for a, b in zip(ACCENT_TOP, ACCENT_BOTTOM))
        gd.line([(0, i), (S, i)], fill=c + (255,))

    # Rounded-square mask (rx = 14/64 of the canvas).
    mask = Image.new("L", (S, S), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, S - 1, S - 1], radius=round(14 * S / 64), fill=255)

    img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    img.paste(grad, (0, 0), mask)

    d = ImageDraw.Draw(img)
    w = round(7.5 * S / 64)
    # Y: two arms meeting the stem.
    d.line([pt(19, 18), pt(32, 33), pt(45, 18)], fill=CREAM, width=w, joint="curve")
    d.line([pt(32, 33), pt(32, 47)], fill=CREAM, width=w)
    # Rounded endpoints.
    for x, y in [(19, 18), (45, 18), (32, 47), (32, 33)]:
        cx, cy = pt(x, y)
        r = w / 2
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=CREAM)

    img.save("app/favicon.ico", format="ICO", sizes=[(16, 16), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)])
    print("wrote app/favicon.ico")


if __name__ == "__main__":
    main()
