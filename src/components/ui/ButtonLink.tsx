import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Icon, type IconName } from "./Icon";

type Variant = "primary" | "secondary" | "ghost-light" | "outline";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent-500 text-navy-950 hover:bg-accent-400 shadow-[0_8px_20px_-8px_rgb(201_161_59/0.7)]",
  secondary: "bg-navy-900 text-white hover:bg-navy-800",
  "ghost-light":
    "border border-white/30 text-white hover:border-white/70 hover:bg-white/5",
  outline:
    "border border-navy-900/20 text-navy-900 hover:border-navy-900 hover:bg-navy-900/[0.03]",
};

export const buttonClass = (variant: Variant = "primary", size: "md" | "lg" = "md") =>
  `group inline-flex items-center justify-center gap-2 rounded-md font-display font-semibold tracking-[-0.005em] transition-[background-color,border-color,color,box-shadow] duration-(--duration-base) ${
    size === "lg" ? "h-13 px-7 text-[0.975rem]" : "h-11 px-5 text-sm"
  } ${variants[variant]}`;

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: Variant;
  size?: "md" | "lg";
  icon?: IconName;
  className?: string;
  children: ReactNode;
};

export function ButtonLink({
  variant = "primary",
  size = "md",
  icon = "arrowRight",
  className = "",
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <Link className={`${buttonClass(variant, size)} ${className}`} {...rest}>
      {children}
      <Icon
        name={icon}
        size={18}
        className="transition-transform duration-(--duration-base) group-hover:translate-x-0.5 motion-reduce:transition-none"
      />
    </Link>
  );
}

/** Inline text link with an arrow, used at the end of cards and sections. */
export function ArrowLink({
  className = "",
  children,
  ...rest
}: Omit<ComponentProps<typeof Link>, "className"> & { className?: string; children: ReactNode }) {
  return (
    <Link
      className={`group inline-flex items-center gap-1.5 font-display text-sm font-semibold text-blue-600 hover:text-blue-700 ${className}`}
      {...rest}
    >
      {children}
      <Icon
        name="arrowRight"
        size={16}
        className="transition-transform duration-(--duration-base) group-hover:translate-x-0.5"
      />
    </Link>
  );
}
