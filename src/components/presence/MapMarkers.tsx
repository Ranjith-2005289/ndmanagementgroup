"use client";

import type { PresenceLocation } from "@/data/presence";
import { toPercent } from "./geo";

type MapMarkersProps = {
  locations: PresenceLocation[];
  selectedId?: string | null;
  onSelect?: (id: string) => void;
};

/** Accessible HTML markers layered over the SVG map, with hover/focus labels. */
export function MapMarkers({ locations, selectedId, onSelect }: MapMarkersProps) {
  return (
    <ul className="absolute inset-0" aria-label="Operating locations">
      {locations.map((location) => {
        const { left, top } = toPercent(location.lon, location.lat);
        const hq = location.kind === "headquarters";
        const selected = selectedId === location.id;
        return (
          <li key={location.id} className="absolute" style={{ left: `${left}%`, top: `${top}%` }}>
            <button
              type="button"
              onClick={() => onSelect?.(location.id)}
              aria-pressed={onSelect ? selected : undefined}
              className="group absolute -translate-x-1/2 -translate-y-1/2 rounded-full p-2"
            >
              <span className="sr-only">
                {location.city}
                {hq ? ", head office" : ""}: {location.engagements.join("; ")}
              </span>
              <span aria-hidden className="relative flex size-5 items-center justify-center">
                <span
                  className={`absolute inset-0 rounded-full motion-safe:animate-ping ${hq ? "bg-accent-500/50" : "bg-white/60"}`}
                />
                <span
                  className={`relative size-4 rounded-full border-[3px] border-white shadow-md ${
                    hq ? "bg-accent-500" : "bg-navy-900"
                  } ${selected ? "ring-4 ring-accent-500/35" : ""}`}
                />
              </span>
              <span
                aria-hidden
                className={`pointer-events-none absolute bottom-full left-1/2 mb-1 -translate-x-1/2 rounded-md bg-navy-900 px-3 py-2 text-left whitespace-nowrap text-white shadow-lg transition-all duration-200 ${
                  selected
                    ? "visible translate-y-0 opacity-100"
                    : "invisible translate-y-1 opacity-0 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:visible group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                }`}
              >
                <span className="block font-display text-sm font-bold">{location.city}</span>
                <span className="block text-xs text-blue-100/80">
                  {hq ? "Head office and operations" : "Operations"}
                </span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
