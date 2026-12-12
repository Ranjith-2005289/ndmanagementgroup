import { history } from "@/data/company";
import { siteConfig } from "@/config/site";
import { Icon } from "@/components/ui/Icon";

/**
 * Non-photographic panel used where authentic photographs are not yet
 * available. Summarises the company's documented journey.
 */
export function BrandPanel() {
  return (
    <div className="relative overflow-hidden rounded-lg bg-navy-900 p-8 text-white shadow-(--shadow-lift) sm:p-10">
      <div aria-hidden className="bg-grid-dark absolute inset-0" />
      <div aria-hidden className="absolute -top-24 -right-24 size-72 rounded-full bg-blue-600/30 blur-3xl" />
      <div className="relative">
        <p className="eyebrow text-accent-400!">Our journey</p>
        <p className="mt-3 font-display text-2xl font-bold">Bengaluru, since {siteConfig.founded.year}</p>
        <ol className="relative mt-8 space-y-6 border-l border-white/15 pl-6">
          {history.map((entry) => (
            <li key={entry.label} className="relative">
              <span
                aria-hidden
                className="absolute top-1.5 -left-[1.86rem] size-3 rounded-full border-2 border-navy-900 bg-accent-500"
              />
              <p className="font-display text-sm font-bold text-accent-400">{entry.label}</p>
              <p className="mt-0.5 text-[0.95rem] text-blue-50">{entry.title}</p>
            </li>
          ))}
        </ol>
        <div className="mt-9 flex items-start gap-3 rounded-md border border-white/10 bg-white/5 p-4 text-sm text-blue-100/80">
          <Icon name="pin" size={20} className="mt-0.5 shrink-0 text-accent-400" />
          <p>
            {siteConfig.contact.address.lines.join(", ")}, {siteConfig.contact.address.locality}{" "}
            {siteConfig.contact.address.postalCode}
          </p>
        </div>
      </div>
    </div>
  );
}
