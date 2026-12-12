import { recruitmentWorkflow } from "@/data/services";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function RecruitmentWorkflow() {
  return (
    <Section labelledBy="workflow-title" tone="navy" className="overflow-hidden">
      <div aria-hidden className="bg-grid-dark absolute inset-0" />
      <div className="relative">
        <SectionHeading
          id="workflow-title"
          tone="dark"
          eyebrow="Our recruitment approach"
          title="From requirement to deployment, and beyond"
          description="An illustration of how we approach recruitment, based on our screening and deployment practices."
        />
        <ol className="mt-14 grid gap-px overflow-hidden rounded-lg bg-white/10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {recruitmentWorkflow.map((step, index) => (
            <li key={step.title} className="relative bg-navy-900">
              <Reveal delay={index * 0.07} className="flex h-full flex-col p-7">
                <span className="flex items-center gap-3">
                  <span className="inline-flex size-10 items-center justify-center rounded-full border border-accent-400/60 font-display text-sm font-bold text-accent-400">
                    {index + 1}
                  </span>
                  {index < recruitmentWorkflow.length - 1 && (
                    <span aria-hidden className="h-px flex-1 bg-linear-to-r from-accent-400/60 to-transparent" />
                  )}
                </span>
                <h3 className="mt-6 font-display text-[1.05rem] font-bold text-white!">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-blue-100/75">{step.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
