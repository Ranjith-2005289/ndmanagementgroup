import type { Service } from "@/data/services";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Icon } from "@/components/ui/Icon";
import { IconTile } from "@/components/ui/IconTile";
import { Reveal } from "@/components/ui/Reveal";

/** Full description of one service, with capabilities, examples and an enquiry CTA. */
export function ServiceDetail({ service, index }: { service: Service; index: number }) {
  const flip = index % 2 === 1;
  return (
    <article id={service.slug} aria-labelledby={`${service.slug}-title`} className="scroll-mt-28">
      <Reveal className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <div className={`lg:col-span-5 ${flip ? "lg:order-2" : ""}`}>
          <div className="relative overflow-hidden rounded-lg border border-line bg-surface p-10">
            <div aria-hidden className="bg-grid-light absolute inset-0" />
            <div className="relative flex flex-col items-start gap-8">
              <IconTile name={service.icon} size="lg" />
              <ul className="flex flex-wrap gap-2">
                {(service.examples ?? service.capabilities).map((item) => (
                  <li key={item} className="rounded-sm border border-line bg-white px-3 py-1.5 text-sm font-medium text-navy-800">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="lg:col-span-7">
          {service.featured && <p className="eyebrow mb-3">Core service</p>}
          <h3 id={`${service.slug}-title`} className="text-[1.75rem] leading-tight">
            {service.title}
          </h3>
          <p className="mt-4 text-[1.0625rem] leading-relaxed text-muted">{service.description}</p>
          <h4 className="mt-7 font-display text-sm font-bold tracking-wide text-navy-900 uppercase">Key capabilities</h4>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {service.capabilities.map((capability) => (
              <li key={capability} className="flex items-start gap-2.5 text-[0.95rem] text-ink">
                <Icon name="check" size={18} className="mt-0.5 shrink-0 text-accent-500" />
                {capability}
              </li>
            ))}
          </ul>
          <ButtonLink href={`/contact?service=${service.slug}`} variant="secondary" className="mt-8">
            Enquire about this service
          </ButtonLink>
        </div>
      </Reveal>
    </article>
  );
}
