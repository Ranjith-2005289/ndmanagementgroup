import { createNetwork, type Vec3 } from "./network";

const SIZE = 600;
const SCALE = 108;
const ANGLE = 0.6;

function project([x, y, z]: Vec3) {
  // Rotate around Y, then a mild perspective.
  const rx = x * Math.cos(ANGLE) + z * Math.sin(ANGLE);
  const rz = -x * Math.sin(ANGLE) + z * Math.cos(ANGLE);
  const p = 7.4 / (7.4 - rz);
  return { x: SIZE / 2 + rx * SCALE * p, y: SIZE / 2 - y * SCALE * p, depth: rz };
}

const network = createNetwork();
const points = network.nodes.map(project);
const round = (n: number) => Math.round(n * 10) / 10;

/**
 * Static SVG rendering of the hero network. Server-rendered, so it is the
 * first paint, the no-JavaScript view, and the reduced-motion/mobile view.
 */
export function HeroFallback() {
  return (
    <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="size-full" aria-hidden focusable="false">
      <defs>
        <radialGradient id="hero-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#3b74c0" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#3b74c0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={SIZE / 2} cy={SIZE / 2} r={260} fill="url(#hero-glow)" />
      <ellipse
        cx={SIZE / 2}
        cy={SIZE / 2}
        rx={262}
        ry={92}
        transform={`rotate(-18 ${SIZE / 2} ${SIZE / 2})`}
        fill="none"
        stroke="#c9a13b"
        strokeOpacity="0.7"
        strokeWidth="1.5"
      />
      <g stroke="#7fa8de" strokeWidth="1">
        {network.edges.map(([a, b]) => (
          <line
            key={`${a}-${b}`}
            x1={round(points[a].x)}
            y1={round(points[a].y)}
            x2={round(points[b].x)}
            y2={round(points[b].y)}
            strokeOpacity={round(0.18 + ((points[a].depth + points[b].depth) / 2 + 2.2) * 0.06)}
          />
        ))}
      </g>
      {points.map((p, i) => {
        const hub = network.hubs.includes(i);
        return (
          <circle
            key={i}
            cx={round(p.x)}
            cy={round(p.y)}
            r={hub ? 10 : 5.5}
            fill={hub ? "#c9a13b" : "#dce7f5"}
            opacity={round(0.55 + (p.depth + 2.2) * 0.1)}
          />
        );
      })}
      <g className="animate-float">
        <rect x="455" y="128" width="66" height="44" rx="3" fill="#143059" transform="rotate(-10 488 150)" />
        <rect x="465" y="148" width="46" height="4" fill="#c9a13b" transform="rotate(-10 488 150)" />
      </g>
      <rect x="92" y="96" width="34" height="34" fill="#c9a13b" opacity="0.9" transform="rotate(14 109 113)" />
      <path d="M118 430 l24 -30 l24 30 l-24 30z" fill="#1f5aa6" />
    </svg>
  );
}
