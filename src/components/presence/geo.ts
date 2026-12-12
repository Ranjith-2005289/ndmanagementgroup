import map from "@/data/generated/karnataka-map.json";

export const MAP_WIDTH = map.width;
export const MAP_HEIGHT = map.height;

/** Projects longitude/latitude to map viewBox coordinates (same transform as the build script). */
export function projectToMap(lon: number, lat: number) {
  const { k, scale, translate } = map.projection;
  return { x: lon * k * scale + translate[0], y: -lat * scale + translate[1] };
}

/** Marker position as a percentage of the map box, for HTML overlays. */
export function toPercent(lon: number, lat: number) {
  const { x, y } = projectToMap(lon, lat);
  return { left: (x / MAP_WIDTH) * 100, top: (y / MAP_HEIGHT) * 100 };
}

export const districts = map.districts;
