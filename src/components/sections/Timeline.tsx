import { history } from "@/data/company";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Timeline() {
  return (
    <Section labelledBy="history-title" tone="surface">
      <SectionHeading
        id="history-title"
        eyebrow="Our history"
        title="Growing with our clients since 2017"
        description="Each move of our office has followed the growth of our work."
        align="center"
      />
      <ol className="relative mx-auto mt-16 max-w-4xl">
        <span aria-hidden className="absolute top-2 bottom-2 left-4 w-px bg-line-strong md:left-1/2" />
        {history.map((entry, index) => {
          const right = index % 2 === 1;
          return (
            <li key={entry.label} className="relative pb-12 pl-14 last:pb-0 md:grid md:grid-cols-2 md:gap-16 md:pl-0">
              <span
                aria-hidden
                className={`absolute top-1 left-4 flex size-8 -translate-x-1/2 items-center justify-center rounded-full border-4 border-surface md:left-1/2 ${
                  index === history.length - 1 ? "bg-accent-500" : "bg-blue-600"
                }`}
              >
                <span className="size-2 rounded-full bg-white" />
              </span>
              <Reveal
                y={24}
                className={`card p-6 sm:p-7 ${right ? "md:col-start-2" : "md:col-start-1 md:text-right"}`}
              >
                <p className="font-display text-sm font-bold tracking-wide text-accent-700">{entry.label}</p>
                <h3 className="mt-2 text-h3">{entry.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{entry.description}</p>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
