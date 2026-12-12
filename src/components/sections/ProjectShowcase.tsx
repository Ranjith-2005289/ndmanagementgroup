import { projects } from "@/data/projects";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

const featured = projects.filter((project) => project.slug !== "digital-infrastructure");

export function ProjectShowcase() {
  return (
    <Section labelledBy="projects-title" tone="surface">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading
            id="projects-title"
            eyebrow="Project experience"
            title="Trusted by public-sector organisations"
            description="Our documented engagements include municipal corporations and state public-sector companies in Bengaluru and across Karnataka."
          />
          <ButtonLink href="/projects" variant="outline" className="mt-9">
            View projects
          </ButtonLink>
        </div>
        <ol className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
          {featured.map((project, index) => (
            <li key={project.slug}>
              <Reveal delay={(index % 2) * 0.08} className="card group relative h-full overflow-hidden p-7 lg:p-8">
                <span
                  aria-hidden
                  className="absolute top-0 left-0 h-1 w-full origin-left scale-x-0 bg-accent-500 transition-transform duration-500 group-hover:scale-x-100"
                />
                <div className="flex items-start justify-between gap-4">
                  <p className="font-display text-[2rem] leading-none font-extrabold tracking-tight text-navy-900">
                    {project.acronym}
                  </p>
                  <Icon name={project.icon} size={28} className="text-blue-600" />
                </div>
                <p className="mt-2 text-sm font-medium text-muted">{project.organisation}</p>
                <h3 className="mt-6 text-h3">{project.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{project.description}</p>
                <p className="mt-6 flex flex-wrap gap-2 text-xs font-semibold">
                  <span className="rounded-sm bg-blue-50 px-2.5 py-1 text-blue-700">{project.category}</span>
                  <span className="inline-flex items-center gap-1 rounded-sm bg-surface px-2.5 py-1 text-navy-800">
                    <Icon name="pin" size={13} />
                    {project.location}
                  </span>
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
