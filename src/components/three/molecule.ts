import {
  BufferAttribute,
  Color,
  CylinderGeometry,
  DirectionalLight,
  Fog,
  Group,
  HemisphereLight,
  IcosahedronGeometry,
  InstancedMesh,
  MathUtils,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  Quaternion,
  Scene,
  Vector3,
  WebGLRenderer,
  type BufferGeometry,
} from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

/** Written by scripts/build-molecule.mjs from a published crystal structure. */
export type MoleculeData = {
  elements: string;
  positions: number[][];
  bonds: number[][];
  axes: number[][];
  cell: { sign: number[]; at: number[] }[];
};

export type Part = "ring" | "hydroxyl" | "amide";

type Palette = Record<"C" | "N" | "O" | "H" | "bond", string>;
const ON_LIGHT: Palette = { C: "#23466a", N: "#8b9dae", O: "#00a494", H: "#f3f6f7", bond: "#8b9dae" };
const ON_DARK: Palette = { C: "#6f8fad", N: "#d9e2ea", O: "#19b8a7", H: "#ffffff", bond: "#8ea6bb" };
const RADIUS: Record<string, number> = { C: 0.4, N: 0.4, O: 0.4, H: 0.26 };

const UP = new Vector3(0, 1, 0);
const { clamp, lerp, smoothstep } = MathUtils;

/** One solid shape for the given atoms and bonds, coloured per vertex so it draws in a single call. */
function solid(positions: number[][], data: MoleculeData, atoms: number[], bonds: number[][], palette: Palette, detail: number) {
  const paint = (geometry: BufferGeometry, hex: string) => {
    const { count } = geometry.attributes.position;
    const { r, g, b } = new Color(hex);
    geometry.setAttribute("color", new BufferAttribute(new Float32Array(count * 3).map((_, i) => [r, g, b][i % 3]), 3));
    return geometry.deleteAttribute("uv");
  };
  const at = (i: number) => new Vector3(...positions[i]);
  const pieces = [
    ...atoms.map((i) => {
      const element = data.elements[i] as "C" | "N" | "O" | "H";
      return paint(new IcosahedronGeometry(RADIUS[element], detail).translate(...at(i).toArray()), palette[element]);
    }),
    ...bonds.map(([i, j]) => {
      const [from, to] = [at(i), at(j)];
      const stick = new CylinderGeometry(0.13, 0.13, from.distanceTo(to), detail > 3 ? 20 : 6, 1, true).toNonIndexed();
      stick.applyQuaternion(new Quaternion().setFromUnitVectors(UP, to.clone().sub(from).normalize()));
      return paint(stick.translate(...from.add(to).multiplyScalar(0.5).toArray()), palette.bond);
    }),
  ];
  const merged = mergeGeometries(pieces);
  pieces.forEach((piece) => piece.dispose());
  return merged;
}

/** Renderer, camera and light shared by both scenes. The light comes from the left, as in every photograph. */
function studio(canvas: HTMLCanvasElement, fov: number) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  const scene = new Scene();
  const key = new DirectionalLight("#ffffff", 2.7);
  key.position.set(-3, 2.2, 2.4);
  scene.add(key, new HemisphereLight("#eaf1f6", "#3a4f64", 1.5));
  const camera = new PerspectiveCamera(fov, 1, 1, 4000);
  return {
    renderer,
    scene,
    camera,
    resize() {
      const { clientWidth: width, clientHeight: height } = canvas;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    },
    dispose() {
      scene.traverse((object) => {
        if (!(object instanceof Mesh)) return;
        object.geometry.dispose();
        object.material.dispose();
      });
      renderer.dispose();
    },
  };
}

/** The turn that lays the ring flat to the camera with the long axis level. */
function faceOn(data: MoleculeData) {
  const at = (i: number) => new Vector3(...data.positions[i]);
  const x = at(8).sub(at(0)).normalize();
  const z = x.clone().cross(at(2).sub(at(6))).normalize();
  return new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(x, z.clone().cross(x), z)).invert();
}

/** Atom numbers in paracetamol.json. The methyl group has no button, so it only ever dims. */
const PARTS: [Part | "methyl", number[]][] = [
  ["methyl", [10, 17, 18, 19]],
  ["hydroxyl", [0, 11]],
  ["amide", [7, 8, 9, 16]],
  ["ring", [1, 2, 3, 4, 5, 6, 12, 13, 14, 15]],
];

/** One molecule that can be turned, with its named parts lit separately. Draws only when asked to. */
export function createExplorer(canvas: HTMLCanvasElement, data: MoleculeData) {
  const { renderer, scene, camera, resize, dispose } = studio(canvas, 24);
  camera.position.z = 18;

  const model = new Group();
  model.quaternion.copy(faceOn(data));
  const turntable = new Group().add(model);
  scene.add(turntable);

  const owner = (bond: number[]) => PARTS.findIndex(([, atoms]) => bond.some((i) => atoms.includes(i)));
  const materials = PARTS.map(([, atoms], n) => {
    const material = new MeshStandardMaterial({ vertexColors: true, roughness: 0.42 });
    const bonds = data.bonds.filter((bond) => owner(bond) === n);
    model.add(new Mesh(solid(data.positions, data, atoms, bonds, ON_DARK, 7), material));
    return material;
  });

  return {
    resize,
    dispose,
    /** Angles in radians. `lit[part]` runs from 0 (dimmed) to 1 (fully lit). */
    render(yaw: number, pitch: number, lit: Record<Part, number> & { methyl: number }) {
      turntable.rotation.set(pitch, yaw, 0);
      PARTS.forEach(([name], n) => materials[n].color.setScalar(lerp(0.3, 1, lit[name])));
      renderer.render(scene, camera);
    },
  };
}

/** Repeatable pseudo-random numbers, so every visitor and every rendered still shows the same crystal. */
function random(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}

const STRAYS = 24;

export type LatticeOptions = {
  dark: boolean;
  /** Colour of the crystal face the film ends on, and of the page the scene ends on. */
  face: string;
  page: string;
  /** Points inside the logo mark, centred on 0,0, one unit wide. */
  mark: [number, number][];
  /** Width of the finished mark as a share of the canvas width. */
  markWidth: number;
  /** Half width and half height of the finished crystal, in angstroms. */
  reach?: [number, number];
};

/** Drifting molecules lock into the real paracetamol crystal, then gather into the logo. Position depends only on `t`. */
export function createLattice(canvas: HTMLCanvasElement, data: MoleculeData, options: LatticeOptions) {
  const { renderer, scene, camera, resize, dispose } = studio(canvas, 34);
  const { reach = [40, 23] } = options;
  const [face, page] = [new Color(options.face), new Color(options.page)];
  const background = new Color();
  const fog = new Fog(background, 1, 100);
  scene.background = background;
  scene.fog = fog;

  // Hydrogen is left out here: it doubles the triangles and cannot be made out at this size.
  const heavy = [...data.elements].flatMap((element, i) => (element === "H" ? [] : [i]));
  const heavyBonds = data.bonds.filter((bond) => bond.every((i) => heavy.includes(i)));
  const palette = options.dark ? ON_DARK : ON_LIGHT;
  const material = new MeshStandardMaterial({ vertexColors: true, roughness: 0.5 });
  const mirrored = data.positions.map((p) => p.map((v) => -v));

  // Look straight down the crystal's a axis: whole columns line up and the real zigzag packing shows.
  const axes = data.axes.map((axis) => new Vector3(...axis));
  const view = new Quaternion().setFromUnitVectors(axes[0].clone().normalize(), new Vector3(0, 0, 1));
  const half = new Quaternion().setFromAxisAngle(UP, Math.PI);
  const sites = [];
  for (let i = -9; i <= 9; i++)
    for (let j = -9; j <= 9; j++)
      for (let k = -9; k <= 9; k++)
        for (const { sign, at } of data.cell) {
          const position = new Vector3(...at)
            .addScaledVector(axes[0], i)
            .addScaledVector(axes[1], j)
            .addScaledVector(axes[2], k)
            .applyQuaternion(view);
          const rank = Math.max(Math.abs(position.x) / reach[0], Math.abs(position.y) / reach[1], Math.abs(position.z) / 9);
          // Two of the four molecules in the cell are mirror images; the other pair is a half turn away.
          sites.push({ position, rank, mirror: sign[1] * sign[0] * sign[2] < 0, turned: sign[0] * sign[1] < 0 });
        }
  sites.sort((p, q) => p.rank - q.rank).length = options.mark.length;

  const next = random(20071);
  const spread = (size: number) => (next() - 0.5) * size;
  const tumble = () => new Quaternion(spread(2), spread(2), spread(2), spread(2)).normalize();
  const flat = new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), 0.65).multiply(faceOn(data));
  // Pair sites and mark points column by column, so the crystal flows into the logo without crossing paths.
  const inColumns = <T,>(items: T[], x: (item: T) => number, y: (item: T) => number) => {
    const columns = Math.round(Math.sqrt(items.length * 1.8));
    const size = Math.ceil(items.length / columns);
    return [...items]
      .sort((p, q) => x(p) - x(q))
      .map((item, n) => ({ item, column: Math.floor(n / size) }))
      .sort((p, q) => p.column - q.column || y(p.item) - y(q.item))
      .map(({ item }) => item);
  };
  const marks = inColumns(options.mark, (p) => p[0], (p) => p[1]);

  const molecules = inColumns(sites, (s) => s.position.x, (s) => s.position.y).map((site, n) => ({
    ...site,
    ordered: view.clone().multiply(site.turned ? half : new Quaternion()),
    start: site.position.clone().add(new Vector3(spread(46), spread(34), spread(40))),
    loose: tumble(),
    // The crystal grows outwards from its centre, a little unevenly.
    delay: clamp(site.rank * 0.62 + spread(0.16), 0, 0.72),
    mark: marks[n],
  }));
  // Strays are 4-aminophenol, a known paracetamol impurity: the same molecule without its acetyl end.
  const strays = Array.from({ length: STRAYS }, () => ({
    start: new Vector3(spread(60), spread(36), spread(30)),
    loose: tumble(),
    away: new Vector3(spread(1), spread(1), 0.25 + next() * 0.5).normalize(),
  }));

  const mesh = (positions: number[][], atoms: number[], count: number) => {
    const bonds = heavyBonds.filter((bond) => bond.every((i) => atoms.includes(i)));
    const instanced = new InstancedMesh(solid(positions, data, atoms, bonds, palette, 2), material, count);
    instanced.frustumCulled = false;
    scene.add(instanced);
    return instanced;
  };
  const groups = [false, true].map((mirror) => {
    const members = molecules.filter((molecule) => molecule.mirror === mirror);
    return { members, mesh: mesh(mirror ? mirrored : data.positions, heavy, members.length) };
  });
  const strayMesh = mesh(data.positions, heavy.filter((i) => i < 8), STRAYS);

  const [position, rotation, scale, matrix] = [new Vector3(), new Quaternion(), new Vector3(), new Matrix4()];
  const MARK = 100;

  return {
    resize,
    dispose,
    triangles: () => renderer.info.render.triangles,
    /** t runs 0 to 1: blank crystal face, molecules lock (0.05 to 0.56), then gather into the mark (0.6 to 0.92). */
    render(t: number) {
      const enter = smoothstep(t, 0, 0.16);
      const lock = clamp((t - 0.08) / 0.46, 0, 1);
      const gather = clamp((t - 0.6) / 0.32, 0, 1);

      background.copy(face).lerp(page, smoothstep(t, 0.6, 0.82));
      fog.color.copy(background);
      // The lens lengthens as order arrives, which flattens the view until every column stacks up.
      camera.fov = lerp(34, 7, smoothstep(t, 0.2, 0.56));
      camera.updateProjectionMatrix();
      const tan = 2 * Math.tan(MathUtils.degToRad(camera.fov / 2));
      const pull = smoothstep(gather, 0, 0.9);
      const width = lerp(lerp(30, 62, smoothstep(t, 0, 0.5)), MARK / options.markWidth, pull);
      const distance = width / (tan * camera.aspect);
      camera.position.z = distance;
      // Fog hides everything at first, so the scene grows out of the plain crystal face.
      fog.near = distance - lerp(lerp(40, 6, enter), -200, pull);
      fog.far = distance + lerp(lerp(-10, 26, enter), 400, pull);

      groups.forEach(({ members, mesh }) => {
        members.forEach((m, n) => {
          const settle = smoothstep(lock, m.delay, m.delay + 0.28);
          const toMark = smoothstep(gather, m.rank * 0.22, 0.7 + m.rank * 0.22);
          position.copy(m.start).lerp(m.position, settle);
          rotation.copy(m.loose).slerp(m.ordered, settle);
          if (toMark) {
            position.lerp(scale.set(m.mark[0] * MARK, m.mark[1] * MARK, 0), toMark);
            rotation.slerp(flat, toMark);
          }
          mesh.setMatrixAt(n, matrix.compose(position, rotation, scale.setScalar(lerp(1, 0.42, toMark))));
        });
        mesh.instanceMatrix.needsUpdate = true;
      });
      strays.forEach((s, n) => {
        // Pushed out ahead of the growing crystal.
        position.copy(s.start).addScaledVector(s.away, 70 * lock * lock);
        strayMesh.setMatrixAt(n, matrix.compose(position, s.loose, scale.setScalar(lock < 1 ? 1 : 0)));
      });
      strayMesh.instanceMatrix.needsUpdate = true;
      renderer.render(scene, camera);
    },
  };
}

/** Evenly spaced points inside the logo monogram, centred on 0,0 and one unit wide. Browser only. */
export function markPoints(mark: { width: number; height: number; ink: string; teal: string }): [number, number][] {
  const pen = document.createElement("canvas").getContext("2d")!;
  const shapes = [new Path2D(mark.ink), new Path2D(mark.teal)];
  const step = 13;
  const points: [number, number][] = [];
  for (let y = step / 2; y < mark.height; y += step)
    for (let x = step / 2; x < mark.width; x += step)
      if (shapes.some((shape) => pen.isPointInPath(shape, x, y)))
        points.push([x / mark.width - 0.5, (mark.height / 2 - y) / mark.width]);
  return points;
}
