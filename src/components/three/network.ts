/**
 * Deterministic "connected workforce" network shared by the WebGL hero scene
 * and its static SVG fallback, so both show the same composition.
 */

export type Vec3 = [number, number, number];

export type Network = {
  nodes: Vec3[];
  /** Indices of nodes rendered as larger gold "hub" nodes. */
  hubs: number[];
  edges: [number, number][];
};

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createNetwork(count = 46, radius = 2.15, seed = 2017): Network {
  const rand = mulberry32(seed);
  const nodes: Vec3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i++) {
    // Fibonacci sphere with radial jitter: even spread, organic feel.
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    const jitter = 0.72 + rand() * 0.38;
    nodes.push([
      Math.cos(theta) * r * radius * jitter,
      y * radius * 0.92 * jitter,
      Math.sin(theta) * r * radius * jitter,
    ]);
  }

  const edgeSet = new Set<string>();
  const edges: [number, number][] = [];
  nodes.forEach((a, i) => {
    const nearest = nodes
      .map((b, j) => ({ j, d: (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2 }))
      .filter(({ j }) => j !== i)
      .sort((p, q) => p.d - q.d)
      .slice(0, 3);
    for (const { j } of nearest) {
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (!edgeSet.has(key)) {
        edgeSet.add(key);
        edges.push(i < j ? [i, j] : [j, i]);
      }
    }
  });

  const hubs = [3, 11, 19, 27, 34, 41].filter((i) => i < count);
  return { nodes, hubs, edges };
}
