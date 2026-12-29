import { BufferAttribute, BufferGeometry } from 'three';

/**
 * The SAREB mark as solid calligraphy.
 *
 * Each pen stroke is described by its two edges, taken from the logo's own curves and
 * both running the same way along the stroke. A cross-section is swept between them, so
 * seen from the front the silhouette is exactly the logo.
 */
type Edge = [d: string, reversed?: boolean, from?: number, to?: number];
interface Stroke {
  parts: [Edge, Edge][];
  /** How far each end curls back, in logo units: where one stroke tucks behind another. */
  tuck: [number, number];
  /** Rounds off an end that finishes in a flat pen cut instead of a point. */
  cut?: [boolean, boolean];
}

const STROKES: Stroke[] = [
  {
    parts: [
      [
        ['M88.25 48.37C86.33 54.29 85.27 60.58 83.03 66.37C77.13 81.6 62 89.37 53.33 102.65', true],
        ['M66.27 113.55C72.36 101.82 80.85 91.67 86.35 79.64'],
      ],
      [
        ['M115.42 32.45C115.19 38.82 115.83 47.05 113.5 53.12C110.72 60.34 101.26 61.26 95.52 57.09C92.55 54.94 90.37 51.25 88.25 48.37', true],
        ['M86.35 79.64C101.29 95.41 112.55 79.91 117.47 64.63'],
      ],
      [
        ['M143.44 44.63C129.91 49.85 123.39 42.91 115.42 32.45', true],
        ['M117.47 64.63C142.17 100.02 162.22 47.17 153.28 24.94C150.26 17.44 145.29 12.93 139.17 7.86', false, 0, 0.55],
      ],
      [
        ['M139.17 7.86C136.84 24.78 132.05 32 143.44 44.63', true],
        ['M117.47 64.63C142.17 100.02 162.22 47.17 153.28 24.94C150.26 17.44 145.29 12.93 139.17 7.86', false, 0.55, 1],
      ],
    ],
    tuck: [9, 0],
    cut: [true, false],
  },
  {
    parts: [
      [
        ['M188 241.25C194.82 227.24 197.05 213.33 192.78 198.1C177.12 142.27 102.17 144.08 62.46 114.54C31.68 91.64 26.27 72.24 31.85 35.92'],
        ['M31.85 35.92C21.32 52.91 15.09 71.72 18.15 91.91C28.26 158.72 117.94 163.35 162.13 196.46C177.58 208.03 185.24 222.37 188 241.25', true],
      ],
    ],
    tuck: [11, 6],
  },
  {
    parts: [
      [
        ['M178.29 382.84C187.15 375.33 193.18 362.81 197.07 352.05C210.84 313.94 211.93 261.91 178.14 233.35C148.72 208.49 103.27 200.8 71.02 177.83C41.6 156.87 48.3 144.78 40.63 135.92'],
        ['M40.63 135.92C34.79 142.73 34.25 154.35 34.72 162.97C37.69 217.08 119.15 231.98 156.01 256.07C165.38 262.2 173.97 270.29 180.33 279.54C197.93 305.14 195.05 335.27 186.19 363.46C184.09 370.12 180.42 376.22 178.29 382.84', true],
      ],
    ],
    tuck: [5, 12],
  },
  {
    parts: [
      [
        ['M173.37 275.27C129.7 333.62 33.96 309.59 26.88 243.96C25.37 229.93 28.76 217.25 33.18 204.08'],
        ['M33.18 204.08C-26.45 279.07 53.86 373.9 137.31 331.11C157.13 320.96 171.61 305.11 179.43 284.33', true],
      ],
    ],
    tuck: [11, 5],
    cut: [true, false],
  },
];

const UNIT = 0.01; // logo units to scene units: the mark is about 3.75 tall
const CENTRE = [112, 195] as const;
const RING = 44;
const ROWS = 260;

function sample([d, reversed = false, from = 0, to = 1]: Edge, count: number) {
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', d);
  const total = path.getTotalLength();
  return Array.from({ length: count }, (_, i) => {
    const s = i / (count - 1);
    const p = path.getPointAtLength(total * (from + (to - from) * (reversed ? 1 - s : s)));
    return [p.x, p.y] as const;
  });
}

/** Evens out the tiny curvature steps where the logo's curves join; gloss would show them as kinks. */
function relax(points: (readonly [number, number])[], passes: number) {
  let current = points;
  for (let n = 0; n < passes; n++) {
    current = current.map((p, i) => {
      const before = current[i - 1];
      const after = current[i + 1];
      if (!before || !after) return p;
      return [(before[0] + 2 * p[0] + after[0]) / 4, (before[1] + 2 * p[1] + after[1]) / 4] as const;
    });
  }
  return current;
}

function buildStroke({ parts, tuck, cut = [false, false] }: Stroke) {
  let a: (readonly [number, number])[] = [];
  let b: (readonly [number, number])[] = [];
  const perPart = Math.round(ROWS / parts.length);
  parts.forEach(([ea, eb], i) => {
    const skip = i ? 1 : 0; // the first row of a part repeats the last row of the one before
    a.push(...sample(ea, perPart).slice(skip));
    b.push(...sample(eb, perPart).slice(skip));
  });

  if (parts.length === 1) {
    a = relax(a, 160);
    b = relax(b, 160);
  }

  const rows = a.length;
  const position = new Float32Array(rows * RING * 3);
  const index: number[] = [];

  for (let i = 0; i < rows; i++) {
    const t = i / (rows - 1);
    const [ax, ay] = a[i];
    const [bx, by] = b[i];
    const half = Math.hypot(ax - bx, ay - by) / 2;
    let height = 11.5 * Math.tanh((half * 0.62) / 11.5); // thick strokes level off gently
    if (cut[0]) height *= Math.sqrt(1 - (1 - Math.min(t / 0.05, 1)) ** 2);
    if (cut[1]) height *= Math.sqrt(1 - (1 - Math.min((1 - t) / 0.05, 1)) ** 2);
    const depth = -tuck[0] * (1 - t) ** 5 - tuck[1] * t ** 5;

    for (let j = 0; j < RING; j++) {
      const angle = (j / RING) * Math.PI * 2;
      const u = Math.cos(angle);
      const lift = Math.sign(Math.sin(angle)) * (1 - Math.abs(u) ** 2.2) ** 0.72;
      const k = (i * RING + j) * 3;
      position[k] = (ax + ((bx - ax) * (u + 1)) / 2 - CENTRE[0]) * UNIT;
      position[k + 1] = (CENTRE[1] - (ay + ((by - ay) * (u + 1)) / 2)) * UNIT;
      position[k + 2] = (depth + height * lift) * UNIT;
      if (i < rows - 1) {
        const p = i * RING + j;
        const q = i * RING + ((j + 1) % RING);
        index.push(p, p + RING, q, q, p + RING, q + RING);
      }
    }
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(position, 3));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}

export const buildMark = () => STROKES.map(buildStroke);
