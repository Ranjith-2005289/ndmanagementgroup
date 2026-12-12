import Link from "next/link";

/**
 * Typographic wordmark in the brand's navy and gold.
 * When the official logo file is supplied, place it in /public/brand and
 * replace the mark below with next/image (see README).
 */
export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const light = tone === "light";
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-2.5 rounded-sm"
    >
      <span
        aria-hidden
        className="relative inline-flex size-10 items-center justify-center overflow-hidden rounded-md bg-blue-600 font-display text-[0.95rem] font-extrabold tracking-tight text-white"
      >
        <span className="relative z-10">ND</span>
        <span className="absolute -right-2 -bottom-2 size-5 rotate-45 bg-accent-500" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[1.05rem] font-extrabold tracking-[0.06em] whitespace-nowrap ${light ? "text-white" : "text-navy-900"}`}
        >
          ND <span className="text-accent-500">MANAGEMENT</span>
        </span>
        <span
          className={`mt-1 hidden text-[0.62rem] font-medium whitespace-nowrap xs:block tracking-[0.16em] uppercase ${light ? "text-blue-100/70" : "text-muted"}`}
        >
          Manpower &amp; Commercial Services
        </span>
        <span className="sr-only">, home page</span>
      </span>
    </Link>
  );
}
