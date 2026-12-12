import type { ReactNode } from "react";
import { MAP_HEIGHT, MAP_WIDTH, districts } from "./geo";

type KarnatakaMapProps = {
  /** District names to highlight (must match the generated map data). */
  highlighted: string[];
  /** HTML overlay (markers) positioned over the map. */
  children?: ReactNode;
  className?: string;
};

/**
 * Karnataka district map rendered as static SVG on the server.
 * District names are exposed through <title> for hover and assistive tech.
 */
export function KarnatakaMap({ highlighted, children, className = "" }: KarnatakaMapProps) {
  const active = new Set(highlighted);
  return (
    <div
      className={`relative mx-auto w-full ${className}`}
      style={{ aspectRatio: `${MAP_WIDTH} / ${MAP_HEIGHT}` }}
    >
      <svg
        viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
        className="absolute inset-0 size-full drop-shadow-[0_24px_30px_rgb(13_34_64/0.18)]"
        role="img"
        aria-label="Map of Karnataka showing its districts and ND Management's operating locations"
      >
        <g strokeLinejoin="round">
          {districts.map((district) => {
            const isActive = active.has(district.name);
            return (
              <path
                key={district.name}
                d={district.path}
                className={`stroke-white transition-colors duration-200 ${
                  isActive ? "fill-blue-600 hover:fill-blue-700" : "fill-blue-100 hover:fill-[#c9d9ef]"
                }`}
                strokeWidth={1.1}
              >
                <title>{`${district.name} district${isActive ? " (ND Management operating location)" : ""}`}</title>
              </path>
            );
          })}
        </g>
      </svg>
      {children}
    </div>
  );
}
