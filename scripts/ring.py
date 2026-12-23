"""Draws public/images/scope/ring.webp, the steel ring around every round window. Run: python scripts/ring.py (needs numpy and pillow).

A height map lit by a studio of soft lights. 400 units wide: the hole is 150 in radius, the ring 184, the rest is its shadow.
"""
from pathlib import Path
import numpy as np
from PIL import Image

OUT, SUPER = 1200, 2
SIZE = OUT * SUPER
UNIT = SIZE / 400  # pixels in one unit
rng = np.random.default_rng(7)

axis = (np.arange(SIZE, dtype=np.float32) + 0.5) / UNIT - 200
x, y = np.meshgrid(axis, -axis)  # y points up
r, angle = np.hypot(x, y), np.arctan2(y, x)


def ramp(value, start, end):
    t = np.clip((value - start) / (end - start), 0, 1)
    return t * t * (3 - 2 * t)


def blur(picture, units):
    """Three box blurs, close enough to a soft one."""
    n = max(1, int(units * UNIT / 2))
    for ax in (0, 1) * 3:
        total = np.cumsum(np.pad(picture, [(n + 1, n) if a == ax else (0, 0) for a in (0, 1)], mode="edge"), axis=ax, dtype=np.float64)
        picture = ((np.take(total, range(2 * n + 1, total.shape[ax]), ax) - np.take(total, range(total.shape[ax] - 2 * n - 1), ax)) / (2 * n + 1)).astype(np.float32)
    return picture


# The flange: a rounded outer edge, a flat face, a fine turned groove, a bevel down to the rubber, the rubber itself.
height = 9 * np.sqrt(np.clip(1 - np.clip((r - 179.5) / 4.5, 0, 1) ** 2, 0, 1))
height -= 7 * np.clip((157.5 - r) / 5.5, 0, 1)
height -= 0.55 * np.exp(-(((r - 159.6) / 0.45) ** 2))
rubber = (r < 152) & (r > 148)
height = np.where(r < 152, 1.6 * np.sqrt(np.clip(1 - ((r - 150) / 2) ** 2, 0, 1)), height)

# Which way the brush marks scatter the light, and how much. Turned steel scatters away from the centre.
tilt_x, tilt_y, rough = x / r, y / r, np.full_like(r, 0.2)

# Twelve bolts. Nobody turns them all to the same angle.
for i in range(12):
    a = (i + 0.5) / 12 * 2 * np.pi
    cx, cy = 169 * np.cos(a), 169 * np.sin(a)
    row, col = int((200 - cy) * UNIT), int((200 + cx) * UNIT)
    n = int(11 * UNIT)
    box = np.s_[row - n : row + n, col - n : col + n]
    bx, by = x[box] - cx, y[box] - cy
    d, turn = np.hypot(bx, by), rng.uniform(0, np.pi / 3)
    flats = np.max([bx * np.cos(turn + k * np.pi / 3) + by * np.sin(turn + k * np.pi / 3) for k in range(6)], axis=0)
    washer = 9 + 1.3 * np.clip((8.6 - d) / 0.6, 0, 1)
    head = 10.3 + 4.6 * np.clip((5.7 - flats) / 0.45, 0, 1) - 0.62 * np.clip(d - 5.0, 0, 3)
    dish = -0.5 * ramp(d, 3.6, 2.9)
    on = flats < 5.7
    height[box] = np.where(on, head + dish, np.where(d < 8.6, washer, height[box]))
    near = d < 8.6
    tilt_x[box] = np.where(near, bx / np.maximum(d, 0.1), tilt_x[box])
    tilt_y[box] = np.where(near, by / np.maximum(d, 0.1), tilt_y[box])
    rough[box] = np.where(near, 0.13, rough[box])

height = blur(height, 0.35)
down, right = np.gradient(height, 1 / UNIT)
slope_x, slope_y = -right, down

# Marks of the lathe: thin circles that fade in and out on their way round.
marks = rng.normal(size=(1400, 240)).astype(np.float32)
for _ in range(30):
    marks = (np.roll(marks, 1, 1) + marks * 2 + np.roll(marks, -1, 1)) / 4
marks /= marks.std()
turned = marks[((r * 7).astype(int)) % 1400, ((angle / (2 * np.pi) + 0.5) * 239.99).astype(int)]


def studio(dx, dy, dz):
    """The room the steel reflects: a big light above on the left, a strip on the right, a pale wall, a darker floor."""
    light = 0.47 + 0.3 * ramp(dy, -0.7, 0.9)
    light = light + 0.95 * ramp(dx * -0.55 + dy * 0.72 + dz * 0.42, 0.5, 0.97)
    light = light + 0.5 * ramp(dx * 0.93 + dy * -0.12 + dz * 0.34, 0.74, 0.98)
    light = light + 0.28 * ramp(dx * -0.5 + dy * -0.8 + dz * 0.33, 0.8, 0.98)
    return light - 0.2 * ramp(dx * 0.35 + dy * -0.85 + dz * 0.4, 0.55, 0.95)


shade = np.zeros_like(r)
spread = np.linspace(-2, 2, 11)
weights = np.exp(-(spread**2) / 2)
for s, w in zip(spread, weights / weights.sum()):
    nx, ny = slope_x + tilt_x * rough * s, slope_y + tilt_y * rough * s
    nz = 1 / np.sqrt(nx * nx + ny * ny + 1)
    nx, ny = nx * nz, ny * nz
    # The light stands near, so its reflection moves a little across the ring.
    dx, dy, dz = 2 * nx * nz + x / 900, 2 * ny * nz + y / 900, 2 * nz * nz - 1
    shade += w * studio(dx, dy, dz)
shade *= 1 + 0.035 * turned * (rough > 0.15)

# Shadows: walk from every point towards the light and see whether something higher stands in the way.
shadow = np.zeros_like(r)
for sway in (-0.35, 0, 0.35):
    lx, ly = np.cos(2.2 + sway), np.sin(2.2 + sway)
    hidden = np.zeros_like(r)
    for step in np.arange(0.5, 9, 0.75):
        moved = np.roll(height, (int(ly * step * UNIT), int(-lx * step * UNIT)), (0, 1))
        hidden = np.maximum(hidden, np.clip((moved - height - step * 0.95) / 1.2, 0, 1))
    shadow += hidden / 3
corner = np.clip(blur(height, 2.2) - height, 0, 3) / 3
shade *= (1 - 0.5 * blur(shadow, 0.5)) * (1 - 0.55 * corner)

steel = np.stack([shade * 0.955, shade * 0.985, shade * 1.0], -1)
black = (0.035 + 0.13 * np.clip(shade - 0.45, 0, 1))[..., None] * np.array([0.9, 1, 1.05])
colour = np.where(rubber[..., None], black, steel)
colour = np.clip(colour, 0, None)
colour = colour / (1 + 0.16 * colour**2)  # keeps the brightest spots from going flat

# Inside the hole: the ring's shadow on the glass and a faint window in it. Outside: the shadow on the wall.
ring = np.clip((184 - r) * UNIT, 0, 1) * np.clip((r - 148) * UNIT, 0, 1)
deep = np.clip((r - (143 - 5 * (-x * 0.59 + y * 0.81) / 150 * 1.0)) / 12, 0, 1) ** 2 * 0.5 * (r < 149)
window = ramp(-x * 0.55 + y * 0.83, 62, 128) * ramp(np.hypot(x - 34, y + 50), 157, 160) * (r < 143) * 0.2
window = blur(window.astype(np.float32), 0.6) * (r < 149)
wall = blur((np.hypot(x, y + 5) < 183).astype(np.float32), 6) * 0.34 * (r > 149) * np.clip((199 - np.maximum(abs(x), abs(y))) / 8, 0, 1)

alpha = np.maximum(deep, wall)
paint = np.zeros_like(colour)
paint = np.where(alpha[..., None] > 0, np.array([0.01, 0.06, 0.08]), paint) * alpha[..., None]
paint, alpha = paint * (1 - window[..., None]) + window[..., None], alpha * (1 - window) + window
paint, alpha = paint * (1 - ring[..., None]) + np.clip(colour, 0, 1) * ring[..., None], alpha * (1 - ring) + ring

full = np.concatenate([paint, alpha[..., None]], -1).reshape(OUT, SUPER, OUT, SUPER, 4).mean((1, 3))
full[..., :3] /= np.maximum(full[..., 3:], 1e-4)
target = Path(__file__).parent.parent / "public/images/scope/ring.webp"
Image.fromarray((np.clip(full, 0, 1) * 255 + 0.5).astype(np.uint8), "RGBA").save(target, quality=84, method=6)
print(f"{target.name}: {target.stat().st_size // 1024} kB")
