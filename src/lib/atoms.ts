/** Draws atoms and bonds on a 2D canvas. Shared by the click effects and the 404 page. Colours match the 3D viewer. */
export type Molecule = {
  elements: string;
  /** In ångström, flat side facing the visitor. */
  positions: number[][];
  /** Two atom numbers, and the bond order when it is not 1. */
  bonds: number[][];
};
export type Palette = Record<string, string>;

export const ON_LIGHT: Palette = { C: "#23466a", N: "#8b9dae", O: "#00a494", H: "#c3ced8", bond: "#8b9dae" };
export const ON_DARK: Palette = { C: "#8fabc6", N: "#d9e2ea", O: "#3cc9b9", H: "#ffffff", bond: "#8ea6bb" };
const RADIUS: Record<string, number> = { C: 0.34, N: 0.34, O: 0.34, H: 0.2 };

export const clamp = (value: number) => Math.min(1, Math.max(0, value));
/** 0 to 1 between two moments, slowing down at the end. */
export const during = (time: number, from: number, to: number) => 1 - (1 - clamp((time - from) / (to - from))) ** 3;

export function dot(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number, colour: string) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, 7);
  ctx.fill();
}

export function line(ctx: CanvasRenderingContext2D, from: number[], to: number[], width: number, colour: string) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(from[0], from[1]);
  ctx.lineTo(to[0], to[1]);
  ctx.stroke();
}

/** `apart` moves every atom outwards from the centre, in pixels. `bonded` runs from 0 (no bonds) to 1 (whole bonds). */
export function drawMolecule(
  ctx: CanvasRenderingContext2D,
  { elements, positions, bonds }: Molecule,
  { x, y, size, turn, apart, bonded, palette }: { x: number; y: number; size: number; turn: number; apart: number; bonded: number; palette: Palette },
) {
  const reach = Math.max(...positions.map((p) => Math.hypot(...p))) + 0.3;
  const scale = size / 2 / reach;
  const [cos, sin] = [Math.cos(turn), Math.sin(turn)];
  const points = positions.map(([px, py, pz], i) => {
    const angle = Math.atan2(py, px) + i * 0.7;
    const depth = pz * cos - px * sin;
    return [x + (px * cos + pz * sin) * scale + Math.cos(angle) * apart, y + (py + depth * 0.25) * scale + Math.sin(angle) * apart, depth];
  });
  if (bonded > 0)
    for (const [i, j, order = 1] of bonds) {
      const [p, q] = [points[i], points[j]];
      const end = [p[0] + (q[0] - p[0]) * bonded, p[1] + (q[1] - p[1]) * bonded];
      const length = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
      const [nx, ny] = [((p[1] - q[1]) / length) * 0.13 * scale, ((q[0] - p[0]) / length) * 0.13 * scale];
      for (const side of order === 2 ? [-1, 1] : [0])
        line(ctx, [p[0] + nx * side, p[1] + ny * side], [end[0] + nx * side, end[1] + ny * side], 0.12 * scale, palette.bond);
    }
  // Far atoms first, so near ones cover them.
  for (const i of points.map((_, n) => n).sort((a, b) => points[a][2] - points[b][2]))
    dot(ctx, points[i][0], points[i][1], RADIUS[elements[i]] * scale, palette[elements[i]]);
}

/** Sets the canvas to its size on screen at a sharp but affordable resolution, and clears it. */
export function fit(canvas: HTMLCanvasElement) {
  const ratio = Math.min(devicePixelRatio, 2);
  const [width, height] = [canvas.clientWidth, canvas.clientHeight];
  if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
  }
  const ctx = canvas.getContext("2d")!;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, width, height);
  return ctx;
}
