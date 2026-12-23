"""Makes the hero film from the six hero stills: range, dish, crystals, one crystal face.

  python asset-source/render/stills.py <wide|tall> <out folder> all <part>/<parts>
  python asset-source/render/stills.py <wide|tall> <out folder> 0 0.3 0.56 0.8      single moments, 0 to 1

Needs numpy, scipy and Pillow. Camera speed and frame widths come from src/components/media/zoom.ts, so the ruler stays right.
"""
import re, sys
from functools import cache
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, median_filter

shape, out, *times = sys.argv[1:]
tall = shape == "tall"
SIZE, COUNT = ((720, 1280), 60) if tall else ((1600, 900), 120)
ruler = Path("src/components/media/zoom.ts").read_text()
SPANS = [float(n) for n in re.search(shape + r": \[([^\]]+)\]", ruler)[1].split(",")]
DISH = float(re.search(r"DISH = ([\d.]+)", ruler)[1])
FACE = np.array([219, 228, 234]) / 255  # #dbe4ea, where the live crystal takes over

# Everything below is measured on the pictures, as a share of their width and height.
PEAK = np.array([0.648, 0.5] if tall else [0.744, 0.292])  # tip of the mountain
HEAP = np.array([0.5455, 0.4935] if tall else [0.6706, 0.419])  # the same tip in the dish
AIM = np.array([0.51, 0.57] if tall else [0.64, 0.6])  # where the camera enters the powder
FLAT = np.array([0.519, 0.541] if tall else [0.545, 0.457])  # middle of the flat crystal
FACE_WIDTH = 0.1 if tall else 0.09
OUTLINE = np.array(
    [[0.30, 0.56], [0.36, 0.534], [0.385, 0.522], [0.411, 0.515], [0.425, 0.508], [0.44, 0.503], [0.469, 0.496], [0.484, 0.499], [0.505, 0.499], [0.52, 0.496], [0.5455, 0.4935], [0.564, 0.499], [0.585, 0.503], [0.606, 0.506], [0.629, 0.515], [0.655, 0.528], [0.7, 0.552]]
    if tall else
    [[0.44, 0.575], [0.464, 0.56], [0.488, 0.535], [0.516, 0.505], [0.533, 0.49], [0.549, 0.478], [0.559, 0.46], [0.568, 0.455], [0.585, 0.448], [0.592, 0.437], [0.601, 0.43], [0.611, 0.437], [0.62, 0.449], [0.634, 0.443], [0.648, 0.43], [0.66, 0.43], [0.6706, 0.419], [0.681, 0.432], [0.691, 0.44], [0.703, 0.45], [0.715, 0.463], [0.724, 0.475], [0.738, 0.487], [0.75, 0.505], [0.762, 0.525], [0.776, 0.56]]
)

# The back rim of the dish, and the oval of powder lying in it: centre, then half width and half height.
RIM = np.array([[0.30, 0.478], [0.36, 0.47], [0.44, 0.464], [0.52, 0.463], [0.60, 0.465], [0.68, 0.475]] if tall else [[0.40, 0.415], [0.44, 0.395], [0.48, 0.38], [0.54, 0.37], [0.61, 0.366], [0.69, 0.372], [0.74, 0.385], [0.80, 0.41]])
# Where the powder lying flat in the dish meets the steel behind it.
BACK = np.array([[0.19, 0.57], [0.2, 0.553], [0.23, 0.54], [0.28, 0.522], [0.36, 0.509], [0.41, 0.505], [0.5, 0.502], [0.615, 0.506], [0.68, 0.516], [0.74, 0.53], [0.775, 0.545], [0.8, 0.565]] if tall else [[0.367, 0.6], [0.39, 0.545], [0.412, 0.525], [0.464, 0.495], [0.516, 0.478], [0.56, 0.468], [0.62, 0.462], [0.69, 0.466], [0.74, 0.48], [0.776, 0.5], [0.8, 0.515], [0.828, 0.535], [0.86, 0.57], [0.873, 0.6]])
OVAL = [0.496, 0.571, 0.302, 0.06] if tall else [0.62, 0.62, 0.25, 0.145]

step = lambda a, b, x: (lambda u: u * u * (3 - 2 * u))(np.clip((np.asarray(x, float) - a) / (b - a), 0, 1))
grey = lambda p: p @ np.array([0.299, 0.587, 0.114], np.float32)
still = lambda name: np.asarray(Image.open(f"asset-source/images/home/hero/home-hero-{name}{'-tall' if tall else ''}.png").convert("RGB"), np.float32) / 255
bytes_ = lambda p: Image.fromarray((np.clip(p, 0, 1) * 255 + 0.5).astype(np.uint8))


class Picture:
    """A picture with half-size copies, so any crop can be drawn sharp and without shimmer."""

    def __init__(self, pixels):
        self.sizes = [bytes_(pixels)]
        while min(self.sizes[-1].size) > 64:
            self.sizes.append(self.sizes[-1].reduce(2))

    def crop(self, corner, share, size=SIZE):
        double = (size[0] * 2, size[1] * 2)
        level = int(np.clip(np.floor(np.log2(max(share * self.sizes[0].width / double[0], 1))), 0, len(self.sizes) - 1))
        picture = self.sizes[level]
        w, h = picture.size
        box = (share * w / double[0], 0, corner[0] * w, 0, share * h / double[1], corner[1] * h)
        return np.asarray(picture.transform(double, Image.AFFINE, box, Image.BICUBIC).reduce(2), np.float32) / 255


range_, dish, crystals = still("range"), still("dish"), still("crystals")
H, W = range_.shape[:2]
share = SPANS[0] / SPANS[1]  # the first picture's width inside the second
place = HEAP - PEAK * share
rows = np.arange(H)[:, None] / H
ridge = median_filter(np.array([np.argmax(gaussian_filter(grey(range_[:, x]), 1.5) > 0.3) for x in range(W)]), 9) / H
settled = (np.interp(place[0] + np.arange(W) / W * share, OUTLINE[:, 0], OUTLINE[:, 1]) - place[1]) / share


xs = np.arange(W) / W
back, rim = np.interp(xs, *BACK.T), np.interp(xs, *RIM.T)
heap = np.interp(xs, *OUTLINE.T)
heaped = step(OUTLINE[0, 0] - 0.05, OUTLINE[0, 0] + 0.03, xs) * step(OUTLINE[-1, 0] + 0.05, OUTLINE[-1, 0] - 0.03, xs)  # soft ends, no seam


def empty_dish():
    """The dish without its heap. Steel is stretched down behind it, and flat powder is borrowed from both sides."""
    seen = np.minimum(np.where(heaped > 0, heap, back), back) - 0.016
    wall = shift(dish, np.where((rows > rim) & (rows < back), rim + (rows - rim) * (seen - rim) / (back - rim), rows))
    flat = []
    for side in OUTLINE[0, 0] - 0.02, OUTLINE[-1, 0] + 0.02:
        x = int(side * W)
        column = dish[:, x - 8 : x + 8].mean(1)
        start = np.interp(side, *BACK.T) + 0.008
        flat.append(np.stack([np.interp(start + np.clip(rows - back, 0, 0.12) * 0.4, rows[:, 0], column[:, c]) for c in range(3)], 2))
    across = np.clip((xs - OUTLINE[0, 0]) / np.ptp(OUTLINE[:, 0]), 0, 1)[None, :, None]
    lying = flat[0] * (1 - across) + flat[1] * across
    made = wall + (lying - wall) * step(-0.002, 0.002, rows - back)[..., None]
    return np.where((rows > rim)[..., None], made, dish).astype(np.float32)


def outline(amount):
    """The heap's outline on its way from the mountain ridge (0) to its own shape (1)."""
    reach = (xs - place[0]) / share
    target = place[1] + np.interp(reach, np.arange(W) / W, ridge) * share
    fade = step(-0.15, 0.02, reach) * step(-0.15, 0.02, 1 - reach)
    return heap + (target - heap) * fade * heaped * (1 - amount)


def basin(amount):
    """The dish with that outline, so only one ridge is ever on screen."""
    now, low = outline(amount), OVAL[1] + OVAL[3] * 0.8
    pushed = shift(dish, np.where((rows >= now) & (rows < low), heap + (rows - now) * (low - heap) / (low - now), rows))
    over = step(-1.5 / H, 1.5 / H, rows - now)[..., None]
    soft = heaped[None, :, None]
    return Picture(((plate * (1 - over) + pushed * over) * soft + dish * (1 - soft)).astype(np.float32))


def shift(picture, source):
    """Moves pixels up or down within their column. `source` is a share of the height."""
    source = source * (H - 1)
    low = np.clip(source.astype(int), 0, H - 2)
    part = (source - low)[..., None].astype(np.float32)
    columns = np.arange(W)
    return picture[low, columns] * (1 - part) + picture[low + 1, columns] * part


def settle(amount):
    """The mountains with their ridge moved towards the outline of the heap, and a mask of the powder."""
    now = ridge + (settled - ridge) * amount
    source = np.where(rows >= now, ridge + (rows - now) * (1 - ridge) / (1 - now), rows * ridge / now)
    return Picture(shift(range_, source)), Picture(np.repeat(step(-1.5 / H, 1.5 / H, rows - now)[..., None], 3, 2))


plate = empty_dish()
night = np.array([np.median(range_[y, ridge > y / H + 0.02], 0) if (ridge > y / H + 0.02).sum() > W // 5 else [np.nan] * 3 for y in range(H)])
night = np.stack([np.interp(np.linspace(0, 1, SIZE[1]), rows[~np.isnan(night[:, 0]), 0], gaussian_filter(night[~np.isnan(night[:, 0]), c], 12)) for c in range(3)], 1)[:, None]


def scatter(texture, seed):
    """Four times the field of view: the picture itself in its place, more of the same powder around it."""
    rng = np.random.default_rng(seed)
    small = np.asarray(bytes_(texture).resize((W // 2, H // 2), Image.LANCZOS), np.float32) / 255
    even = small / gaussian_filter(small, (H // 8, H // 8, 0)) * small.mean((0, 1))
    h, w = small.shape[:2]
    field, height = np.zeros((H * 2, W * 2, 3), np.float32), np.full((H * 2, W * 2), -9, np.float32)
    v, u = np.mgrid[0:h, 0:w]
    dome = lambda reach: 1 - (np.hypot((u / w - 0.5) / 0.5, (v / h - 0.5) / 0.5) / reach) ** 4

    # The most recognisable crystals stay underneath, or the eye finds the repeat.
    known = sum(2.5 * np.exp(-(((u / w - a) / 0.1) ** 2) - ((v / h - b) / 0.16) ** 2) for a, b in [FLAT, (0.88, 0.3), (0.7, 0.17)])

    def lay(patch, top, y, x):
        y0, x0, y1, x1 = max(y, 0), max(x, 0), min(y + h, H * 2), min(x + w, W * 2)
        if y1 <= y0 or x1 <= x0:
            return
        cut, spot = np.s_[y0 - y : y1 - y, x0 - x : x1 - x], np.s_[y0:y1, x0:x1]
        edge = step(-0.05, 0.05, top[cut] - height[spot])[..., None]
        field[spot] = field[spot] * (1 - edge) + patch[cut] * edge
        height[spot] = np.maximum(height[spot], top[cut])

    for row in range(-1, 10):
        for column in range(-1, 10):
            y, x = int((row + rng.uniform(-0.4, 0.4)) * h / 2), int((column + rng.uniform(-0.4, 0.4)) * w / 2)
            turn = np.s_[:: rng.choice([-1, 1]), :: rng.choice([-1, 1])]
            patch = even[turn]
            lay(patch, ((dome(0.8) - known)[turn] + 0.8 * grey(patch) + rng.uniform(0, 0.4)).astype(np.float32), y, x)
    centre = np.round(FLAT * [W * 2, H * 2] - FLAT * [w, h]).astype(int)
    lay(small, (dome(1.05) * 3 + 0.8 * grey(small)).astype(np.float32), centre[1], centre[0])
    return field


@cache
def layer(n):
    return scatter(layer(n - 1), n - 1) if n else crystals


@cache
def powder(n):
    return Picture(layer(n))


scene = Picture(dish)
relief = Picture(gaussian_filter(dish, (H * 0.006, H * 0.006, 0)))
oval = step(1, 0.94, np.hypot((xs - OVAL[0]) / OVAL[2], (rows - OVAL[1]) / OVAL[3]))
mound = step(-0.004, 0.004, rows - heap) * (rows < OVAL[1]) * (heaped > 0.5)
bright = Picture(np.repeat(np.maximum(oval, mound)[..., None], 3, 2))
CLOSE = SPANS[2] / FACE_WIDTH  # millimetres across the crystal picture
xx, yy = np.meshgrid((np.arange(SIZE[0]) + 0.5) / SIZE[0], (np.arange(SIZE[1]) + 0.5) / SIZE[1])


def grains(span, spot):
    """Crystals at any distance. Two sizes at a time: the nearer picture sits inside the wider one."""
    level = int(np.clip(np.ceil(np.log(max(span / CLOSE, 1e-9)) / np.log(4)), 0, 3))
    picture = None
    for n in range(min(level + 1, 3), max(level - 1, 0) - 1, -1):
        wide = span / (CLOSE * 4**n)
        corner = FLAT - spot * wide
        drawn = powder(n).crop(corner, wide)
        if picture is None:
            picture = drawn
            continue
        u, v = corner[0] + xx * wide, corner[1] + yy * wide
        edge = 0.12
        mask = step(0, edge, u) * step(0, edge, 1 - u) * step(0, edge, v) * step(0, edge, 1 - v)
        picture = picture * (1 - mask[..., None]) + drawn * mask[..., None]
    return picture


def frame(t):
    leg = t >= DISH
    u = (t - DISH) / (1 - DISH) if leg else t / DISH
    eased = u * u * (3 - 2 * u)
    span = SPANS[leg] * (SPANS[leg + 1] / SPANS[leg]) ** eased
    if not leg:
        view = span / SPANS[1]
        corner = place * (1 - (view - share) / (1 - share))
        settled_by = float(step(0.08, 0.7, eased))
        picture = (basin(settled_by) if settled_by < 1 else scene).crop(corner, view)
        # At first everything behind the ridge is night. The dish comes out of it as the camera leaves.
        dawn = float(step(0.02, 0.5, eased))
        if dawn < 1:
            now = outline(settled_by)
            away = np.maximum(place[0] - xs, xs - place[0] - share)
            ends = np.interp(xs, [place[0], place[0] + share], np.interp([place[0], place[0] + share], xs, now))
            line = np.where(away < 0, now, ends + (back - ends) * step(0, 0.1, away))
            below = step(-0.0015, 0.0015, corner[1] + yy * view - np.interp(corner[0] + xx * view, xs, line))
            dark = ((1 - below) * (1 - dawn))[..., None]
            picture = picture * (1 - dark) + night * dark
        if eased < 0.8:
            mountains, mask = settle(settled_by)
            wide = view / share
            inside = (corner - place) / share
            x, y = inside[0] + xx * wide, inside[1] + yy * wide
            feather = max(0.42 * min(eased / 0.15, 1) ** 0.5, 1e-6)
            sides = step(0, feather, x) * step(0, feather, 1 - x)
            ground = mask.crop(inside, wide)[..., 0]
            powdery = ground * sides * step(0, feather * 1.2, 1 - y) * (1 - step(0.42, 0.78, eased))
            sky = (1 - ground) * sides * step(0, feather, y) * (y < 0.95) * (1 - step(0, 0.03, eased))
            alpha = np.clip(powdery + sky, 0, 1)[..., None]
            picture = picture * (1 - alpha) + mountains.crop(inside, wide) * alpha
        return picture
    view = span / SPANS[1]
    close = float(np.clip(np.log(view) / np.log(CLOSE / SPANS[1]), 0, 1))
    spot = AIM + (FLAT - AIM) * step(0.25, 1, close)
    if view < CLOSE / SPANS[1]:
        spot = FLAT + (0.5 - FLAT) * step(1, 0, view / (CLOSE / SPANS[1]))
    zoomed = 1 / view
    mix = float(step(np.log(1.8), np.log(9), np.log(zoomed)))
    if not mix:
        return scene.crop(AIM - spot * view, view)
    detail = grains(span, spot)
    if zoomed < 40:
        corner = AIM - spot * view
        shade = relief.crop(corner, view)
        level = shade / dish[int(AIM[1] * H) - 40 : int(AIM[1] * H) + 40, int(AIM[0] * W) - 40 : int(AIM[0] * W) + 40].mean((0, 1))
        detail = detail * (1 + (level - 1) * (1 - step(np.log(9), np.log(40), np.log(zoomed))))
        inside = bright.crop(corner, view)[..., :1] if zoomed < 12 else 1
        base = scene.crop(corner, view)
        picture = base * (1 - mix * inside) + detail * mix * inside
    else:
        picture = detail
    plain = float(step(0.3, 0.92, np.log(CLOSE / span) / np.log(1 / FACE_WIDTH))) if span < CLOSE else 0
    return picture * (1 - plain) + FACE.astype(np.float32) * plain


Path(out).mkdir(parents=True, exist_ok=True)
if times[0] == "all":
    part, parts = map(int, times[1].split("/"))
    for i in range(part, COUNT, parts):
        bytes_(frame(i / (COUNT - 1))).save(f"{out}/frame-{i + 1:04d}.png", compress_level=1)
else:
    for t in map(float, times):
        bytes_(frame(t)).save(f"{out}/t{t:.3f}.png", compress_level=1)
