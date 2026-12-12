import { buildMetadata } from "@/lib/seo";
import { services } from "@/data/services";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { ServiceDetail } from "@/components/sections/ServiceDetail";
import { RecruitmentWorkflow } from "@/components/sections/RecruitmentWorkflow";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata = buildMetadata({
  title: "Our Services",
  description:
    "Manpower supply, recruitment and staffing, HR solutions, electronic goods supply and digital infrastructure solutions from ND Management, Bengaluru.",
  path: "/services",
});

const core = services.filter((service) => service.featured);
const supply = services.filter((service) => !service.featured);

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Manpower, recruitment and supply services"
        description="We supply screened personnel and the equipment organisations depend on, with support from the first requirement to long after deployment."
        crumb={{ name: "Our Services", path: "/services" }}
        aside={
          <nav aria-label="Services on this page" className="rounded-lg border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
            <p className="font-display text-xs font-bold tracking-[0.14em] text-blue-100/70 uppercase">On this page</p>
            <ul className="mt-4 grid gap-1">
              {services.map((service) => (
                <li key={service.slug}>
                  <a href={`#${service.slug}`} className="group flex items-center justify-between rounded-md px-2 py-2 text-[0.95rem] text-blue-50 hover:bg-white/5">
                    {service.title}
                    <Icon name="arrowRight" size={16} className="text-accent-400 opacity-0 transition group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        }
      />
      <Section labelledBy="core-title" tone="white">
        <SectionHeading
          id="core-title"
          eyebrow="Manpower and recruitment"
          title="Our core workforce services"
          description="Supplying and recruiting the right people is at the heart of what we do."
        />
        <div className="mt-16 space-y-24">
          {core.map((service, index) => (
            <ServiceDetail key={service.slug} service={service} index={index} />
          ))}
        </div>
      </Section>
      <RecruitmentWorkflow />
      <Section labelledBy="supply-title" tone="white">
        <SectionHeading
          id="supply-title"
          eyebrow="HR, supply and commercial services"
          title="Supporting services"
          description="HR support for deployed staff, and supply of the equipment and infrastructure our clients need."
        />
        <div className="mt-16 space-y-24">
          {supply.map((service, index) => (
            <ServiceDetail key={service.slug} service={service} index={index} />
          ))}
        </div>
      </Section>
      <FinalCta />
    </>
  );
}
