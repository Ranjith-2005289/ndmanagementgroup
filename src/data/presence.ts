/**
 * Operational locations shown on the Karnataka map.
 *
 * Only locations established by documented engagements are listed. When
 * district-wise deployment data from the company presentation is reconciled
 * (one entry per district, no duplicate spellings), add it here; the map and
 * the location list update automatically. Leave `deployment` undefined rather
 * than showing a figure that cannot be verified.
 *
 * `district` must match a name in src/data/generated/karnataka-map.json.
 */
export type PresenceLocation = {
  id: string;
  city: string;
  district: string;
  /** Decimal degrees, used to place the marker. */
  lat: number;
  lon: number;
  kind: "headquarters" | "operations";
  engagements: string[];
  deployment?: string;
};

export const presenceLocations: PresenceLocation[] = [
  {
    id: "bengaluru",
    city: "Bengaluru",
    district: "Bengaluru Urban",
    lat: 12.9756,
    lon: 77.6066,
    kind: "headquarters",
    engagements: ["Head office, Mittal Towers, MG Road", "BBMP East Zone and Head Office", "BSWML"],
  },
  {
    id: "hubballi-dharwad",
    city: "Hubballi-Dharwad",
    district: "Dharwad",
    lat: 15.3647,
    lon: 75.124,
    kind: "operations",
    engagements: ["HDMC manpower deployment"],
  },
];
