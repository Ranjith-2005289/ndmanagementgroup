import { managementApproach, qualityAssurance } from "@/data/company";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowLink } from "@/components/ui/ButtonLink";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

export function ApproachQuality() {
  return (
    <Section labelledBy="approach-title" tone="white">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <SectionHeading
            id="approach-title"
            eyebrow="Management approach"
            title="How we run every engagement"
          />
          <ol className="mt-10 space-y-4">
            {managementApproach.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index * 0.06} className="flex gap-6 rounded-lg border border-line p-6">
                  <span className="font-display text-3xl leading-none font-extrabold text-blue-100">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <h3 className="text-h3">{step.title}</h3>
                    <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{step.description}</p>
                  </span>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
        <Reveal delay={0.1} className="lg:col-span-5">
          <div className="relative h-full overflow-hidden rounded-lg bg-blue-600 [&_:focus-visible]:outline-white p-9 text-white sm:p-11">
            <div aria-hidden className="bg-grid-dark absolute inset-0" />
            <div aria-hidden className="absolute -right-20 -bottom-20 size-64 rotate-45 bg-accent-500/90" />
            <div className="relative">
              <Icon name="shield" size={36} />
              <p className="eyebrow mt-7 text-blue-100!">Quality assurance</p>
              <h3 className="mt-3 font-display text-2xl font-bold text-white!">{qualityAssurance.heading}</h3>
              <p className="mt-4 leading-relaxed text-blue-50/90">{qualityAssurance.body}</p>
              <ArrowLink href="/certifications" className="mt-8 text-white! hover:text-blue-50!">
                View certifications
              </ArrowLink>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
