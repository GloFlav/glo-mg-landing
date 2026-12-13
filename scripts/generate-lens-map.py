"""Generate the RGB coordinate map used by the hero's SVG lens filter."""

from math import hypot
from pathlib import Path
from struct import pack
from zlib import compress, crc32

SIZE = 256
EDGE_START = 0.85
ZOOM = 1.5
DISPLACEMENT_SCALE = 0.65


def channel(offset):
    return round(255 * (0.5 + offset / DISPLACEMENT_SCALE))


def pixel(x, y):
    x = (x + 0.5) * 2 / SIZE - 1
    y = (y + 0.5) * 2 / SIZE - 1
    radius = hypot(x, y)
    edge = min(1, max(0, (radius - EDGE_START) / (1 - EDGE_START)))
    smooth = edge * edge * (3 - 2 * edge)
    adjustment = (1 / ZOOM - 1) * (1 - smooth)
    return bytes((channel(x * adjustment), channel(y * adjustment), 128))


def chunk(kind, data):
    return pack(">I", len(data)) + kind + data + pack(">I", crc32(kind + data))


rows = b"".join(
    b"\x00" + b"".join(pixel(x, y) for x in range(SIZE)) for y in range(SIZE)
)
destination = Path(__file__).resolve().parents[1] / "public/hero/lens-map.png"
destination.write_bytes(
    b"\x89PNG\r\n\x1a\n"
    + chunk(b"IHDR", pack(">IIBBBBB", SIZE, SIZE, 8, 2, 0, 0, 0))
    + chunk(b"IDAT", compress(rows, 9))
    + chunk(b"IEND", b"")
)
