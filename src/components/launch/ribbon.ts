import { interference } from "@/components/scope/colours";

/**
 * The printed ribbon across the sight glass. It rolls out from left to right, is cut with steel scissors, springs back and falls.
 * One line of points carries the band. The paper in the air is crystal plates, in the colours crystals show between crossed filters.
 */

const POINTS = 90;
const MIDDLE = POINTS / 2;
const STEP = 1 / 120;
const PRINT = "SHAKTI HEALTHCARE";
const [NAVY, TEAL] = ["#10263a", "#12a090"];
const COLOURS = Array.from({ length: 48 }, (_, i) => `rgb(${interference(260 + i * 30).map((v) => Math.round(v * 255)).join(" ")})`);

const clamp = (value: number, low = 0, high = 1) => Math.min(high, Math.max(low, value));
const smooth = (t: number) => clamp(t) ** 2 * (3 - 2 * clamp(t));
const spread = (width: number) => (Math.random() - 0.5) * width;

type Plate = { x: number; y: number; vx: number; vy: number; turn: number; spin: number; flip: number; roll: number; colour: number; shape: Path2D };

/** A flat crystal: six straight sides, none of them quite equal. */
const plate = (size: number) => {
  const path = new Path2D();
  for (let i = 0; i < 6; i++) {
    const [a, r] = [(i / 6) * Math.PI * 2 + spread(0.35), size * (0.75 + Math.random() * 0.4)];
    path.lineTo(Math.cos(a) * r * 1.25, Math.sin(a) * r);
  }
  path.closePath();
  return path;
};

/** `middle` tells where the glass is, in pixels of the canvas. */
export function createRibbon(canvas: HTMLCanvasElement, middle: () => { x: number; y: number; r: number }) {
  const ctx = canvas.getContext("2d")!;
  const family = getComputedStyle(canvas).fontFamily;
  /** One half of the scissors, blade down, with the screw at 0, 0. */
  const blade = new Path2D("M-9 -8L-14 60C-16 120 -10 176 4 214C9 150 11 70 10 -6Z");
  const arm = new Path2D("M-9 -2C-8 -44 14 -64 26 -92L44 -84C32 -54 12 -34 10 2Z");
  const loop = new Path2D("M50 -78C84 -78 98 -110 94 -142C90 -172 64 -182 45 -167C24 -150 18 -82 50 -78Z");
  const hole = new Path2D("M53 -93C36 -97 40 -140 55 -152C67 -160 77 -152 79 -138C81 -114 71 -91 53 -93Z");

  const x = new Float32Array(POINTS);
  const y = new Float32Array(POINTS);
  const px = new Float32Array(POINTS);
  const py = new Float32Array(POINTS);
  let plates: Plate[] = [];
  let [width, height, band, link] = [0, 0, 0, 0];
  let [frame, last, spare, time] = [0, 0, 0, 0];
  let [cutting, parted] = [Infinity, Infinity];
  let place = { x: 0, y: 0, r: 0 };
  let onCut = () => {};

  const resize = () => {
    const scale = Math.min(devicePixelRatio, 2);
    [width, height] = [canvas.clientWidth, canvas.clientHeight];
    canvas.width = width * scale;
    canvas.height = height * scale;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
  };

  const lay = () => {
    place = middle();
    band = clamp(Math.min(width * 0.13, height * 0.115), 50, 104);
    // The point in the middle lies where the scissors come down.
    for (let i = 0; i < POINTS; i++) {
      const t = i / (POINTS - 1);
      x[i] = px[i] = t < 0.5 ? -40 + (place.x + 40) * t * 2 : place.x + (width + 40 - place.x) * (t * 2 - 1);
      y[i] = py[i] = place.y;
    }
    link = (width + 80) / (POINTS - 1);
  };

  const move = (dt: number) => {
    for (let i = 0; i < POINTS; i++) {
      const [vx, vy] = [x[i] - px[i], y[i] - py[i]];
      [px[i], py[i]] = [x[i], y[i]];
      const wind = parted < Infinity ? 0 : Math.sin(i * 0.17 - time * 2.1) * height * 0.22;
      x[i] += vx * 0.994;
      y[i] += vy * 0.994 + (height * (parted < Infinity ? 1.9 : 0.12) + wind) * dt * dt;
    }
    const held = time < parted + 0.85;
    for (let pass = 0; pass < 24; pass++) {
      for (let i = 0; i < POINTS - 1; i++) {
        if (parted < Infinity && i === MIDDLE - 1) continue;
        const [dx, dy] = [x[i + 1] - x[i], y[i + 1] - y[i]];
        const far = Math.hypot(dx, dy) || 1;
        const share = ((far - link * 1.002) / far) * 0.5;
        x[i] += dx * share;
        y[i] += dy * share;
        x[i + 1] -= dx * share;
        y[i + 1] -= dy * share;
      }
      if (held) [x[0], y[0], x[POINTS - 1], y[POINTS - 1]] = [-40, place.y, width + 40, place.y];
    }
  };

  /** Half the width of the band at a point. It turns a little in the air, so it is not equally wide everywhere. */
  const half = (i: number) => (band / 2) * (0.9 + 0.1 * Math.cos(i * 0.26 - time * 1.5));
  const across = (i: number) => {
    const [a, b] = [Math.max(0, i - 1), Math.min(POINTS - 1, i + 1)];
    const [from, to] = [parted < Infinity && i === MIDDLE ? i : a, parted < Infinity && i === MIDDLE - 1 ? i : b];
    const [dx, dy] = [x[to] - x[from], y[to] - y[from]];
    const far = Math.hypot(dx, dy) || 1;
    return [-dy / far, dx / far];
  };

  const drawBand = (from: number, to: number, end: number) => {
    const edge = (i: number, share: number) => {
      const [nx, ny] = across(i);
      return [x[i] + nx * half(i) * share, y[i] + ny * half(i) * share] as const;
    };
    const strip = (top: number, bottom: number) => {
      ctx.beginPath();
      for (let i = from; i <= to; i++) ctx.lineTo(...edge(i, top));
      for (let i = to; i >= from; i--) ctx.lineTo(...edge(i, bottom));
      ctx.closePath();
    };
    ctx.save();
    if (end < width) {
      ctx.beginPath();
      ctx.rect(-50, 0, end + 50, height);
      ctx.clip();
    }
    ctx.shadowColor = "rgb(16 38 58 / 0.28)";
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 9;
    ctx.fillStyle = TEAL;
    strip(-1, 1);
    ctx.fill();
    ctx.shadowColor = "transparent";
    // Light and shade follow the way the band leans.
    for (let i = from; i < to; i++) {
      const lean = Math.sin(i * 0.26 - time * 1.5 + 0.6) * 0.5 + (y[i + 1] - y[i]) / link;
      ctx.fillStyle = lean > 0 ? `rgb(255 255 255 / ${clamp(lean * 0.3, 0, 0.3)})` : `rgb(6 55 58 / ${clamp(-lean * 0.42, 0, 0.42)})`;
      ctx.beginPath();
      for (const [n, share] of [[i, -1], [i + 1, -1], [i + 1, 1], [i, 1]] as const) ctx.lineTo(...edge(n, share));
      ctx.fill();
    }
    ctx.fillStyle = NAVY;
    for (const side of [-1, 1]) {
      strip(side * 0.72, side * 0.86);
      ctx.fill();
    }
    ctx.font = `700 ${band * 0.3}px ${family}`;
    ctx.fillStyle = "#fff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const letter = band * 0.27;
    const every = Math.round((PRINT.length * letter + band * 1.6) / link);
    for (let word = from + 2; word < to; word += every)
      for (let n = 0; n < PRINT.length; n++) {
        const at = word + (n * letter) / link;
        const i = Math.floor(at);
        if (i + 1 > to) break;
        const f = at - i;
        ctx.save();
        ctx.translate(x[i] + (x[i + 1] - x[i]) * f, y[i] + (y[i + 1] - y[i]) * f);
        ctx.rotate(Math.atan2(y[i + 1] - y[i], x[i + 1] - x[i]));
        ctx.fillText(PRINT[n], 0, band * 0.02);
        ctx.restore();
      }
    ctx.restore();
  };

  /** The part still to come, wound up. It gets smaller as it rolls. */
  const drawRoll = (end: number) => {
    if (end > width + 90) return;
    const r = band * (1.05 - 0.5 * clamp(end / width));
    ctx.save();
    ctx.translate(end, place.y - r + band * 0.46);
    ctx.rotate(end / r);
    ctx.shadowColor = "rgb(16 38 58 / 0.35)";
    ctx.shadowBlur = 20;
    ctx.fillStyle = TEAL;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, 7);
    ctx.fill();
    ctx.shadowColor = "transparent";
    ctx.strokeStyle = NAVY;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let a = 0; a < 26; a += 0.2) ctx.lineTo(Math.cos(a) * r * (1 - a / 32), Math.sin(a) * r * (1 - a / 32));
    ctx.stroke();
    ctx.restore();
  };

  const drawScissors = () => {
    const t = time - cutting;
    const [come, leave] = [1 - (1 - clamp(t / 0.8)) ** 3, smooth((t - 1.4) / 0.7)];
    if (t < 0 || leave === 1) return;
    const size = band / 92;
    const open = 0.36 * (1 - smooth((t - 0.9) / 0.3)) + 0.2 * leave;
    ctx.save();
    ctx.translate(place.x, place.y - band / 2 - 34 * size - (1 - come + leave) * (place.y + 60));
    ctx.scale(size, size);
    ctx.lineJoin = "round";
    ctx.strokeStyle = NAVY;
    ctx.lineWidth = 3.4;
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.scale(side, 1);
      ctx.rotate(open / 2);
      ctx.fillStyle = "#fff";
      for (const part of [arm, blade]) {
        ctx.fill(part);
        ctx.stroke(part);
      }
      ctx.beginPath();
      ctx.moveTo(-3, 16);
      ctx.lineTo(3, 180);
      ctx.save();
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = TEAL;
      const ringed = new Path2D(loop);
      ringed.addPath(hole);
      ctx.fill(ringed, "evenodd");
      ctx.stroke(ringed);
      ctx.restore();
    }
    ctx.fillStyle = "#dce4e9";
    ctx.beginPath();
    ctx.arc(0, 0, 7.5, 0, 7);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  };

  /** Out of the glass in every direction, as if the crystals had outgrown it. */
  const burst = () => {
    const many = width < 700 ? 120 : 230;
    plates = Array.from({ length: many }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.min(width, height * 1.5) * (0.25 + Math.random() * 1.15);
      return {
        x: place.x + Math.cos(angle) * place.r * 0.5, y: place.y + Math.sin(angle) * place.r * 0.5,
        vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - height * 0.25,
        turn: Math.random() * 7, spin: spread(5), flip: Math.random() * 7, roll: 2 + Math.random() * 6,
        colour: Math.random() * COLOURS.length, shape: plate(5 + Math.random() * 8),
      };
    });
  };
  const drawPlates = (dt: number) => {
    const drag = 0.16 ** dt;
    for (const p of plates) {
      p.vx *= drag;
      p.vy = p.vy * drag + 230 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.turn += p.spin * dt;
      p.flip += p.roll * dt;
      const face = Math.cos(p.flip);
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.turn);
      ctx.scale(1, face);
      // Tilting a crystal lengthens the way of the light through it, so its colour changes as it turns.
      ctx.fillStyle = COLOURS[Math.floor(p.colour + (1 - Math.abs(face)) * 12) % COLOURS.length];
      ctx.fill(p.shape);
      ctx.restore();
    }
    plates = plates.filter((p) => p.y < height + 30);
  };

  const tick = (now: number) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const end = -60 + (width + 220) * smooth(time / 1.7);
    for (spare += dt; spare >= STEP; spare -= STEP) {
      time += STEP;
      move(STEP);
    }
    if (parted === Infinity && time > cutting + 1.16) {
      parted = time;
      // The tension goes: both ends spring back.
      for (let i = MIDDLE - 14; i < MIDDLE + 14; i++) {
        const near = 1 - Math.abs(i + 0.5 - MIDDLE) / 14.5;
        px[i] += (i < MIDDLE ? 1 : -1) * near * width * 0.0022;
        py[i] += near * height * 0.0042;
      }
      burst();
      onCut();
    }
    ctx.clearRect(0, 0, width, height);
    drawPlates(dt);
    if (parted === Infinity) drawBand(0, POINTS - 1, end);
    else if (time < parted + 3) {
      drawBand(0, MIDDLE - 1, width);
      drawBand(MIDDLE, POINTS - 1, width);
    }
    drawRoll(end);
    drawScissors();
    if (time > parted + 3 && !plates.length) return ctx.clearRect(0, 0, width, height);
    frame = requestAnimationFrame(tick);
  };

  addEventListener("resize", resize);
  return {
    /** Rolls the ribbon out over the glass. */
    start() {
      resize();
      lay();
      last = performance.now();
      frame = requestAnimationFrame(tick);
    },
    /** Brings the scissors. `cut` is called when the ribbon parts. */
    cut(cut: () => void) {
      if (cutting < Infinity) return;
      cutting = time;
      onCut = cut;
    },
    stop() {
      cancelAnimationFrame(frame);
      removeEventListener("resize", resize);
    },
  };
}
