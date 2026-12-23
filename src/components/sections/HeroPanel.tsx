import Link from "next/link";
import { services } from "@/data/services";
import { siteConfig } from "@/config/site";
import { Icon } from "@/components/ui/Icon";

/**
 * Home hero aside: the service lines in the same frosted panel style as the
 * inner-page headers (see PageHero and the Services "On this page" panel).
 */
export function HeroPanel() {
  return (
    <nav
      aria-label="Our services"
      className="relative rounded-lg border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-sm sm:p-8"
    >
      <div
        aria-hidden
        className="absolute inset-x-6 top-0 h-px bg-linear-to-r from-transparent via-accent-500/70 to-transparent sm:inset-x-8"
      />
      <div className="flex items-baseline justify-between gap-4">
        <p className="font-display text-xs font-bold tracking-[0.14em] text-blue-100/70 uppercase">What we deliver</p>
        <p className="text-xs text-blue-100/60">Since {siteConfig.founded.year}</p>
      </div>
      <ul className="mt-5 divide-y divide-white/10">
        {services.map((service) => (
          <li key={service.slug}>
            <Link
              href={`/services#${service.slug}`}
              className="group -mx-2 flex items-center gap-4 rounded-md px-2 py-3 text-[0.95rem] text-blue-50 transition-colors hover:bg-white/5"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-md border border-white/10 bg-navy-900/60 text-accent-400">
                <Icon name={service.icon} size={20} />
              </span>
              <span className="flex-1">{service.title}</span>
              <Icon
                name="arrowRight"
                size={16}
                className="text-accent-400 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100"
              />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
