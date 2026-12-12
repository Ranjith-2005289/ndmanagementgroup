import { whyChoose } from "@/data/company";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

export function WhyChoose() {
  return (
    <Section labelledBy="why-title" tone="navy" className="overflow-hidden">
      <div aria-hidden className="bg-grid-dark absolute inset-0" />
      <div aria-hidden className="absolute -bottom-40 -left-40 size-[32rem] rounded-full bg-blue-600/20 blur-3xl" />
      <div className="relative grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              id="why-title"
              tone="dark"
              eyebrow="Why ND Management"
              title="A partner you can rely on for people and supplies"
              description="Clients work with us because we take the requirement seriously, screen carefully, and stay involved after deployment."
            />
          </div>
        </div>
        <ul className="grid gap-px overflow-hidden rounded-lg bg-white/10 sm:grid-cols-2 lg:col-span-8">
          {whyChoose.map((item, index) => (
            <li key={item.title} className="bg-navy-900">
              <Reveal delay={(index % 2) * 0.08} className="h-full p-7 transition-colors hover:bg-navy-800 lg:p-9">
                <span className="inline-flex size-11 items-center justify-center rounded-md border border-white/15 text-accent-400">
                  <Icon name={item.icon} size={22} />
                </span>
                <h3 className="mt-6 text-h3 text-white!">{item.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-blue-100/75">{item.description}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
