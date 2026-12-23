import { strip } from "./colours";

/** Everything the picture depends on. Lengths are in micrometres, angles in radians, the rest runs from 0 to 1. */
export type View = {
  /** The point of the slide being looked at, and where it sits on the canvas (0 to 1 from the top left). */
  x: number;
  y: number;
  left: number;
  top: number;
  /** How much of the slide fits between the top and the bottom of the canvas. */
  height: number;
  /** Turns the slide. */
  turn: number;
  /** Turns the filters. */
  filter: number;
  /** 0 is a white powder in daylight, 1 is between crossed filters. */
  crossed: number;
  grown: number;
  /** Crystal size, 1 as they come out of the crystalliser. */
  size: number;
  /** 0 is the heap on its slide, 1 is a bed of powder from edge to edge, as thick as `dense` says. */
  bed: number;
  dense: number;
  liquid: number;
  /** 0 blocks, 1 needles, 2 cubes, 3 thin plates. */
  habit: number;
  /** Lines of a sieve over the powder. */
  mesh: number;
  /** How far the crystals have grown from the last word into the new one. */
  blend: number;
  time: number;
};

export const REST: View = { x: 0, y: 0, left: 0.5, top: 0.5, height: 700, turn: 0, filter: 0, crossed: 1, grown: 1, size: 1, bed: 1, dense: 0.55, liquid: 0, habit: 0, mesh: 0, blend: 1, time: 0 };

/** Where the crystal in the middle of the last view lies, near the edge of the heap where the powder is thin. */
export const TARGET = { x: 6900, y: -2300 };

const VERTEX = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

const FRAGMENT = `
precision highp float;
uniform vec2 res, at, spot;
uniform float height, turn, filt, crossed, grown, size, dense, bed, liquid, habit, mesh, blend, time, worded;
uniform sampler2D colours, word;

vec3 hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973));
  q += dot(q, q.yxz + 33.33);
  return fract((q.xxy + q.yzz) * q.zyx);
}
mat2 rot(float a) { float s = sin(a), c = cos(a); return mat2(c, -s, s, c); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(i).x, hash(i + vec2(1, 0)).x, f.x), mix(hash(i + vec2(0, 1)).x, hash(i + vec2(1, 1)).x, f.x), f.y);
}
/* Detail finer than two pixels is left out, so nothing flickers while the camera moves. */
float rough(vec2 p, float px) {
  float sum = 0., step = 2600., gain = .5;
  for (int i = 0; i < 7; i++) {
    sum += gain * (noise(p / step + float(i) * 17.) - .5) * smoothstep(1.5, 4., step / px);
    step *= .47;
    gain *= .62;
    p = rot(.7) * p;
  }
  return sum;
}
/* Height of the heap: a scoop of powder tapped out on the glass. */
float heap(vec2 p) {
  float a = atan(p.y, p.x);
  float r = length(p) * (1. + .1 * sin(a * 2. + .6) + .04 * sin(a * 3. + 4.) + .025 * sin(a * 7.));
  return smoothstep(9400., 300., r);
}
float cover(vec2 p) {
  float h = heap(p);
  float loose = .1 * smoothstep(17000., 7000., length(p));
  return mix(clamp(h * 2.6 + loose, 0., 1.), dense * 1.15, bed);
}

/* One crystal: flat faces leaning in from every side to a flat top. Gives its thickness and the way its surface leans. */
float crystal(vec2 q, float r, vec3 h, out vec2 lean) {
  float cube = step(1.5, habit) * step(habit, 2.5);
  float needle = step(.5, habit) * step(habit, 1.5);
  float plate = step(2.5, habit);
  q.x /= mix(1. + h.z * .65, 3.4 + h.z * 2.6, needle);
  r *= mix(1., .3, needle);
  q.y *= mix(1., 1.5, needle);
  float t = 1e6;
  lean = vec2(0);
  for (int k = 0; k < 6; k++) {
    float i = float(k);
    if (cube > .5 && i > 3.5) break;
    float a = cube > .5 ? i * 1.5708 : (i + .42 * (fract(h.x * 9.7 + i * .53) - .5)) * 1.0472;
    vec2 d = vec2(cos(a), sin(a));
    float edge = r * (cube > .5 ? .8 + .1 * mod(i, 2.) * h.y : .68 + .32 * fract(h.y * 7.3 + i * .37));
    float slope = cube > .5 ? 1.6 : .42 + .8 * fract(h.z * 5.1 + i * .61) + plate * 1.4;
    float v = (edge - dot(q, d)) * slope;
    if (v < t) { t = v; lean = d * slope; }
  }
  float top = r * mix(.2 + .22 * h.x, .1, plate);
  if (t > top) { t = top; lean = (h.xy - .5) * .16; }
  return t / top;
}

vec3 shown(float t, vec3 h, float angle, vec2 q) {
  float path = t * (330. + 1500. * h.y * h.y) * (1. + .05 * (noise(q * .22) - .5));
  float open = sin(2. * (angle - filt));
  return texture2D(colours, vec2(path / 2400., .5)).rgb * (.035 + 1.05 * open * open);
}

/* Loose crystals on a grid of cells, each one shaken out of place. xyz is colour, w is cover. */
vec4 crystals(vec2 p, float cell, float seed, float px, vec3 lamp) {
  vec2 id = floor(p / cell);
  vec4 best = vec4(0);
  float rank = -1.;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 at_ = id + vec2(i, j);
    vec3 h = hash(at_ + seed);
    vec2 c = (at_ + .5 + (h.xy - .5) * .9) * cell;
    vec3 g = hash(at_.yx + seed + 71.);
    float there = cover(c), ripe = grown;
    if (worded > .5) {
      vec2 w = (c - at) / height * vec2(res.y / res.x, 1.) + .5;
      vec2 on = step(.5, texture2D(word, vec2(w.x, 1. - w.y)).rg) * step(abs(w.x - .5), .5) * step(abs(w.y - .5), .5);
      float share = max(on.r * on.g, max(on.r * blend, on.g * (1. - blend)));
      there = step(.01, share) * 1.2;
      ripe *= share;
    }
    if (h.z > there || g.x < rank) continue;
    float up = clamp(ripe * 1.9 - g.y * .9, 0., 1.);
    float r = cell * (.26 + .37 * g.z * g.z) * up * smoothstep(0., .1, there - h.z + .02);
    vec2 q = p - c;
    if (r < px * .3 || dot(q, q) > r * r * 60.) continue;
    float angle = h.x * 6.283;
    vec2 lean;
    q = rot(angle) * q;
    float t = crystal(q, r, g, lean);
    if (t <= 0.) continue;
    rank = g.x;
    float edge = smoothstep(0., 3. * px / r + .02, t);
    vec3 n = normalize(vec3(rot(-angle) * lean, 1.));
    float light = max(dot(n, lamp), 0.);
    vec3 white = mix(vec3(.60, .69, .70), vec3(1.), light) * (.8 + .2 * smoothstep(0., .5, t));
    best = vec4(mix(white, shown(t, g, angle, q), crossed), edge);
  }
  return best;
}

void main() {
  float px = height / res.y;
  vec2 screen = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y) / res;
  vec2 p = at + rot(turn) * ((screen - spot) * res * px * vec2(1, -1));
  vec3 lamp = normalize(vec3(rot(-turn) * vec2(-.62, .5), .62));

  /* The slide on the bench, 76 by 26 mm, with one frosted end. Dark glass, so a white powder shows on a white page. Everything outside it is see-through. */
  vec4 col = vec4(0);
  float onSlide = (1. - bed) * (1. - worded);
  if (onSlide > .001) {
    vec2 s = p - vec2(4000., 0.);
    vec2 d = abs(s) - vec2(38000., 13000.);
    float out_ = length(max(d, 0.)) + min(max(d.x, d.y), 0.);
    vec2 sh = abs(s - rot(turn) * vec2(1100., -1700.)) - vec2(38000., 13000.);
    float dark = smoothstep(3200., -1800., length(max(sh, 0.)) + min(max(sh.x, sh.y), 0.));
    col = vec4(0, 0, 0, .3 * dark);
    float glass = smoothstep(px, -px, out_);
    float sheen = smoothstep(.35, .95, noise(vec2(s.x + s.y * .9, 3.) / 15000.)) * .13;
    float rim = smoothstep(1000., 850., -out_) * (.32 + .5 * smoothstep(-.4, 1., dot(normalize(s / vec2(38000., 13000.)), lamp.xy)));
    float line = smoothstep(2.2 * px, 0., abs(out_ + 900.)) * .5 + smoothstep(1.6 * px, 0., abs(out_)) * .8;
    float frost = smoothstep(px, -px, s.x + 17500.) * (.3 + .05 * noise(s / 160.));
    float a = clamp(.09 + sheen + rim * .55 + line + frost, 0., 1.);
    col = mix(col, vec4(mix(vec3(.030, .105, .140), vec3(.80, .93, .95), a), 1.), glass);
  }

  vec3 field = mix(vec3(.010, .042, .044), vec3(.004, .018, .020), .5 + .5 * noise(p / height * 3.));
  col = mix(col, vec4(field, 1.), max(crossed, max(bed, worded)));

  if (liquid > .001) {
    vec2 q = (p - at) / height;
    float far = length(q);
    q = rot(time * .5 + 1.6 / (.25 + far * 2.)) * q;
    float n = noise(q * 5. + vec2(time * .25, 0)) * .6 + noise(q * 11. - time * .2) * .3 + noise(q * 23.) * .12;
    vec3 wet = mix(vec3(.015, .16, .165), vec3(.10, .62, .56), smoothstep(.22, .9, n));
    wet += .35 * smoothstep(.66, .8, n) * vec3(.7, 1., .95);
    vec2 b = (p - at) / height * 9. + vec2(0., -time * .7);
    vec3 bh = hash(floor(b));
    float ring = length(fract(b) - .5 - (bh.xy - .5) * .5) - .05 - .11 * bh.z;
    wet += step(.62, bh.x) * (smoothstep(.02, 0., abs(ring)) * .5 + smoothstep(0., -.1, ring) * .1);
    col.rgb = mix(col.rgb, wet, liquid);
  }

  float cell = 118. * size;
  /* Too small to draw one by one: the heap as a surface lit from the side. */
  float seen = worded > .5 ? 1. : smoothstep(cell / 3.2, cell / 8., px);
  if (seen < .999) {
    float e = max(px * 1.6, 60.);
    float base = rough(p, px);
    float dx = rough(p + vec2(e, 0), px) - base, dy = rough(p + vec2(0, e), px) - base;
    float hx = heap(p + vec2(300., 0)) - heap(p), hy = heap(p + vec2(0, 300.)) - heap(p);
    vec3 n = normalize(vec3(-vec2(dx, dy) / e * 1500. - vec2(hx, hy) / 300. * 5200., 1.));
    float grain = hash(floor(p / max(px * 1.3, 40.))).x - .5;
    float lit = clamp(dot(n, lamp), 0., 1.);
    vec3 white = mix(vec3(.42, .56, .58), vec3(1., 1., .985), smoothstep(.08, .86, lit)) + grain * .07;
    float there = mix(heap(p) * 2.1 + .3 * smoothstep(15000., 6000., length(p)), dense * 1.15, bed);
    float a = smoothstep(.44, .60, there * (1. + base * 1.6 + grain * 1.5));
    a *= 1. - seen;
    white = mix(white, white * vec3(.5, .62, .66), crossed);
    col = vec4(mix(col.rgb, white, a), max(col.a, a));
  }
  if (seen > .001 && grown > .001) {
    vec4 under = crystals(p + 37., cell * 1.05, 11., px, lamp);
    vec4 over = crystals(p, cell * .72, 5., px, lamp);
    vec4 fine = crystals(p - 53., cell * .4, 29., px, lamp);
    under.a *= seen; over.a *= seen; fine.a *= seen;
    vec3 day = mix(mix(mix(col.rgb, fine.rgb, fine.a), under.rgb, under.a), over.rgb, over.a);
    vec3 night = 1. - (1. - col.rgb) * (1. - fine.rgb * fine.a * .8) * (1. - under.rgb * under.a) * (1. - over.rgb * over.a);
    float a = max(max(under.a, over.a), fine.a);
    col = vec4(mix(day, night, crossed), max(col.a, a));

    /* The one crystal the last view is about. */
    vec2 q = p - vec2(${TARGET.x.toFixed(1)}, ${TARGET.y.toFixed(1)});
    if (bed < .999 && worded < .5 && dot(q, q) < 40000.) {
      vec2 lean;
      vec3 h = vec3(.31, .86, .42);
      q = rot(.62) * q;
      float t = crystal(q, 82., h, lean);
      if (t > 0.) {
        vec3 n = normalize(vec3(rot(-.62) * lean, 1.));
        vec3 white = mix(vec3(.60, .69, .70), vec3(1.), max(dot(n, lamp), 0.));
        col = mix(col, vec4(mix(white, shown(t, h, .62, q) * 1.08, crossed), 1.), smoothstep(0., 3. * px / 82. + .01, t) * seen * (1. - bed));
      }
    }
  }
  if (mesh > .001) {
    vec2 g = abs(fract(p / 210.) - .5);
    float wire = smoothstep(.40 - px / 210., .40 + px / 210., max(g.x, g.y));
    float round_ = .5 + .5 * sin((max(g.x, g.y) - .4) * 31.);
    col.rgb = mix(col.rgb, mix(vec3(.10, .19, .20), vec3(.70, .82, .82), round_), wire * mesh);
  }
  gl_FragColor = col;
}`;

export type Scope = ReturnType<typeof createScope>;

/** Paints on a black sheet the shape of the canvas: red where crystals are to grow, green where they were before. */
type Paint = (sheet: CanvasRenderingContext2D, width: number, height: number) => void;

/** Draws a View on a canvas with one WebGL program and no library. Throws where WebGL is missing. */
export function createScope(canvas: HTMLCanvasElement, options: { word?: string; paint?: Paint } = {}) {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: "high-performance" });
  if (!gl) throw new Error("No WebGL");
  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    if (process.env.NODE_ENV !== "production" && !gl.getShaderParameter(shader, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(shader));
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error("The microscope could not be drawn");
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

  const texture = (unit: number, load: () => void) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    load();
  };
  texture(0, () => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1024, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, strip(1024)));

  const place = Object.fromEntries(
    ["res", "at", "spot", "height", "turn", "filt", "crossed", "grown", "size", "dense", "bed", "liquid", "habit", "mesh", "blend", "time", "worded", "colours", "word"].map((name) => [name, gl.getUniformLocation(program, name)]),
  );
  gl.uniform1i(place.colours, 0);
  gl.uniform1i(place.word, 1);
  let worded = Boolean(options.word || options.paint);

  const sheet = document.createElement("canvas");
  if (worded) texture(1, () => {});

  /** The word as a yellow shape on black, there before and there now, so all of it is grown. */
  const paintWord: Paint = (ctx) => {
    const family = getComputedStyle(canvas).fontFamily;
    ctx.font = `800 100px ${family}`;
    const points = Math.min((sheet.width * 0.94 * 100) / ctx.measureText(options.word!).width, sheet.height * 1.2);
    ctx.font = `800 ${points}px ${family}`;
    ctx.fillStyle = "#ff0";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(options.word!, sheet.width / 2, sheet.height * 0.54);
  };
  const setWord = () => {
    sheet.width = 1024;
    sheet.height = Math.max(1, Math.round((1024 * canvas.height) / canvas.width));
    const ctx = sheet.getContext("2d")!;
    ctx.fillRect(0, 0, sheet.width, sheet.height);
    (options.paint ?? paintWord)(ctx, sheet.width, sheet.height);
    gl.activeTexture(gl.TEXTURE1);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sheet);
  };

  /** Share of the screen's own pixels that is drawn. Falls on a device that cannot keep up. */
  let sharpness = 1;
  let slow = 0;
  const resize = () => {
    const scale = Math.min(devicePixelRatio, 1.5) * sharpness;
    const [width, height] = [Math.round(canvas.clientWidth * scale), Math.round(canvas.clientHeight * scale)];
    if (!width || (canvas.width === width && canvas.height === height)) return;
    canvas.width = width;
    canvas.height = height;
    gl.viewport(0, 0, width, height);
    if (worded) setWord();
  };

  return {
    resize,
    /** Paints the word again, after it has changed. */
    rewrite() {
      resize();
      setWord();
    },
    /** From a word to a bed of crystals. */
    plain() {
      worded = false;
    },
    /** `box` limits the work to one part of the canvas, in CSS pixels from its top left. */
    render(view: View, box?: { x: number; y: number; width: number; height: number }) {
      resize();
      const scale = canvas.width / canvas.clientWidth;
      if (box) {
        gl.enable(gl.SCISSOR_TEST);
        gl.scissor(Math.floor(box.x * scale), Math.floor(canvas.height - (box.y + box.height) * scale), Math.ceil(box.width * scale), Math.ceil(box.height * scale));
      } else gl.disable(gl.SCISSOR_TEST);
      gl.uniform2f(place.res, canvas.width, canvas.height);
      gl.uniform2f(place.at, view.x, view.y);
      gl.uniform2f(place.spot, view.left, view.top);
      gl.uniform1f(place.filt, view.filter);
      gl.uniform1f(place.worded, worded ? 1 : 0);
      for (const name of ["height", "turn", "crossed", "grown", "size", "dense", "bed", "liquid", "habit", "mesh", "blend", "time"] as const) gl.uniform1f(place[name], view[name]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    /** Call with the time each frame took. Ten slow ones in a row make the picture a little coarser. */
    pace(ms: number) {
      slow = ms > 26 && ms < 200 ? slow + 1 : 0;
      if (slow < 10 || sharpness <= 0.4) return;
      slow = 0;
      sharpness *= 0.75;
    },
  };
}
