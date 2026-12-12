import { coreValues } from "@/data/company";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconTile } from "@/components/ui/IconTile";
import { Reveal } from "@/components/ui/Reveal";

export function CoreValues() {
  return (
    <Section labelledBy="values-title" tone="surface">
      <SectionHeading id="values-title" eyebrow="Core values" title="The principles behind our work" align="center" />
      <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {coreValues.map((value, index) => (
          <li key={value.title}>
            <Reveal delay={index * 0.06} className="card card-interactive h-full p-7">
              <IconTile name={value.icon} />
              <h3 className="mt-7 text-h3">{value.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{value.description}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
