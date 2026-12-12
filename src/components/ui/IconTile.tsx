import { Icon, type IconName } from "./Icon";

type IconTileProps = {
  name: IconName;
  size?: "md" | "lg";
  tone?: "blue" | "accent" | "navy";
};

const toneClass = {
  blue: "from-blue-500 to-blue-700",
  accent: "from-accent-400 to-accent-600",
  navy: "from-navy-700 to-navy-950",
};

/**
 * Layered icon tile: two offset plates give a subtle three-dimensional depth
 * without a WebGL canvas.
 */
export function IconTile({ name, size = "md", tone = "blue" }: IconTileProps) {
  const box = size === "lg" ? "size-16" : "size-13";
  return (
    <span className={`relative inline-flex shrink-0 ${box}`} aria-hidden>
      <span
        className={`absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-md ${
          tone === "accent" ? "bg-accent-100" : "bg-blue-100"
        }`}
      />
      <span
        className={`relative inline-flex size-full items-center justify-center rounded-md bg-linear-to-br ${toneClass[tone]} text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_6px_14px_-6px_rgb(13_34_64/0.5)]`}
      >
        <Icon name={name} size={size === "lg" ? 30 : 24} />
      </span>
    </span>
  );
}
