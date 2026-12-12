"use client";

import { useState, type ReactNode } from "react";
import type { PresenceLocation } from "@/data/presence";
import { Icon } from "@/components/ui/Icon";
import { MapMarkers } from "./MapMarkers";

type PresenceExplorerProps = {
  locations: PresenceLocation[];
  /** Server-rendered <KarnatakaMap />; markers are overlaid on the same box. */
  map: ReactNode;
};

/** Map with selectable markers and a synchronised location list. */
export function PresenceExplorer({ locations, map }: PresenceExplorerProps) {
  const [selectedId, setSelectedId] = useState<string | null>(locations[0]?.id ?? null);

  return (
    <div className="grid items-start gap-12 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <div className="relative">
          {map}
          <MapMarkers locations={locations} selectedId={selectedId} onSelect={setSelectedId} />
        </div>
      </div>
      <ul className="space-y-4 lg:col-span-5">
        {locations.map((location) => {
          const selected = selectedId === location.id;
          return (
            <li key={location.id}>
              <button
                type="button"
                onClick={() => setSelectedId(location.id)}
                aria-pressed={selected}
                className={`card w-full p-6 text-left transition-[border-color,box-shadow] ${
                  selected ? "border-accent-500! shadow-(--shadow-lift)" : "hover:border-line-strong"
                }`}
              >
                <span className="flex items-start justify-between gap-4">
                  <span>
                    <span className="block font-display text-lg font-bold text-navy-900">{location.city}</span>
                    <span className="mt-0.5 block text-sm text-muted">{location.district} district</span>
                  </span>
                  <span
                    className={`shrink-0 rounded-sm px-2.5 py-1 font-display text-[0.7rem] font-bold tracking-wider uppercase ${
                      location.kind === "headquarters" ? "bg-accent-100 text-accent-700" : "bg-blue-50 text-blue-700"
                    }`}
                  >
                    {location.kind === "headquarters" ? "Head office" : "Operations"}
                  </span>
                </span>
                <span className="mt-4 block border-t border-line pt-4">
                  <span className="sr-only">Engagements: </span>
                  {location.engagements.map((engagement) => (
                    <span key={engagement} className="mt-1.5 flex items-start gap-2 text-sm text-ink first:mt-0">
                      <Icon name="check" size={16} className="mt-0.5 shrink-0 text-blue-600" />
                      {engagement}
                    </span>
                  ))}
                  {location.deployment && (
                    <span className="mt-3 block text-sm font-semibold text-navy-900">{location.deployment}</span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
