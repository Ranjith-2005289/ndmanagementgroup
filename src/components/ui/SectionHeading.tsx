import type { ReactNode } from "react";

type SectionHeadingProps = {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  as?: "h1" | "h2";
  className?: string;
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  as: Heading = "h2",
  className = "",
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={`${centered ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {eyebrow && (
        <p
          className={`eyebrow mb-4 flex items-center gap-3 ${centered ? "justify-center" : ""} ${tone === "dark" ? "text-accent-400!" : ""}`}
        >
          <span aria-hidden className="h-px w-8 bg-current" />
          {eyebrow}
        </p>
      )}
      <Heading id={id} className={`text-h2 ${tone === "dark" ? "text-white!" : ""}`}>
        {title}
      </Heading>
      {description && (
        <p
          className={`mt-5 text-lead ${tone === "dark" ? "text-blue-100/80" : "text-muted"}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
