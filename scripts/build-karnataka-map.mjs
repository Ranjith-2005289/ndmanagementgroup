/**
 * Converts a Karnataka district GeoJSON into compact, pre-projected SVG paths
 * so the website renders the map without any runtime map library.
 *
 * Source used: https://github.com/udit-001/india-maps-data
 *   geojson/states/karnataka.geojson (Census 2011 district boundaries)
 *
 * Usage:
 *   node scripts/build-karnataka-map.mjs <path-to-karnataka.geojson>
 *
 * Output: src/data/generated/karnataka-map.json
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { geoIdentity, geoPath } from "d3-geo";

const input = process.argv[2];
if (!input) {
  console.error("Usage: node scripts/build-karnataka-map.mjs <karnataka.geojson>");
  process.exit(1);
}

const WIDTH = 600;
const HEIGHT = 720;
// Planar projection: longitude is scaled by cos(reference latitude) so the
// state keeps its familiar proportions. Markers use the same transform.
const LAT_REF = 15;
const K = Math.cos((LAT_REF * Math.PI) / 180);
const MIN_STEP = 0.9; // px; drop vertices closer than this after projection

const geo = JSON.parse(readFileSync(input, "utf8"));

const toPlanar = (coords) =>
  typeof coords[0] === "number"
    ? [coords[0] * K, coords[1]]
    : coords.map(toPlanar);

const planar = {
  type: "FeatureCollection",
  features: geo.features.map((f) => ({
    ...f,
    geometry: { ...f.geometry, coordinates: toPlanar(f.geometry.coordinates) },
  })),
};

const projection = geoIdentity().reflectY(true).fitSize([WIDTH, HEIGHT], planar);
const scale = projection.scale();
const [tx, ty] = projection.translate();

const project = ([x, y]) => [x * scale + tx, -y * scale + ty];

function ringToPath(ring) {
  const pts = [];
  for (const c of ring) {
    const p = project(c);
    const last = pts[pts.length - 1];
    if (!last || Math.hypot(p[0] - last[0], p[1] - last[1]) >= MIN_STEP) pts.push(p);
  }
  if (pts.length < 3) return "";
  return (
    "M" +
    pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join("L") +
    "Z"
  );
}

function geometryToPath(geometry) {
  const polygons =
    geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates;
  return polygons.flatMap((poly) => poly.map(ringToPath)).join("");
}

const districts = planar.features
  .map((f) => ({
    name: f.properties.district,
    path: geometryToPath(f.geometry),
  }))
  .sort((a, b) => a.name.localeCompare(b.name));

// Sanity check with d3's own path generator (bounds must fit the viewBox).
const [[x0, y0], [x1, y1]] = geoPath(projection).bounds(planar);

const out = {
  source:
    "https://github.com/udit-001/india-maps-data (Census 2011 district boundaries)",
  width: WIDTH,
  height: HEIGHT,
  projection: { latRef: LAT_REF, k: K, scale, translate: [tx, ty] },
  bounds: [
    [x0, y0],
    [x1, y1],
  ],
  districts,
};

const here = dirname(fileURLToPath(import.meta.url));
const outFile = resolve(here, "../src/data/generated/karnataka-map.json");
mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, JSON.stringify(out));
console.log(
  `Wrote ${districts.length} districts to ${outFile} (${(JSON.stringify(out).length / 1024).toFixed(0)} KB)`,
);
