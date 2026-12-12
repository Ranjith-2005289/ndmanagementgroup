import Link from "next/link";
import { services } from "@/data/services";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconTile } from "@/components/ui/IconTile";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function ServicesGrid() {
  return (
    <Section labelledBy="services-title" tone="white">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading
          id="services-title"
          eyebrow="Our services"
          title="Workforce and supply services under one roof"
          description="From deploying screened personnel to supplying equipment and digital infrastructure, we cover the requirements organisations bring to us most often."
        />
        <ButtonLink href="/services" variant="outline" className="shrink-0 self-start lg:self-end">
          View all services
        </ButtonLink>
      </div>
      <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <li key={service.slug}>
            <Reveal delay={(index % 3) * 0.07} className="h-full">
              <Link
                href={`/services#${service.slug}`}
                className="card card-interactive group flex h-full flex-col p-7 lg:p-8"
              >
                <IconTile name={service.icon} />
                <h3 className="mt-7 text-h3">{service.title}</h3>
                <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-muted">{service.summary}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 font-display text-sm font-semibold text-blue-600">
                  Learn more
                  <Icon name="arrowRight" size={16} className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
