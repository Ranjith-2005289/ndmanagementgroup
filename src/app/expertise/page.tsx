import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { expertiseAreas } from "@/data/expertise";
import { projects } from "@/data/projects";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { IconTile } from "@/components/ui/IconTile";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata = buildMetadata({
  title: "Our Expertise",
  description:
    "Public-sector manpower support, administrative and technical staffing, data entry operators, engineering manpower, and electronic goods and digital infrastructure supply in Karnataka.",
  path: "/expertise",
});

const projectBySlug = new Map(projects.map((project) => [project.slug, project]));

export default function ExpertisePage() {
  return (
    <>
      <PageHero
        eyebrow="Our expertise"
        title="Capabilities shaped by public-sector work"
        description="Our experience with municipal corporations and state public-sector organisations informs every staffing and supply engagement we take on."
        crumb={{ name: "Our Expertise", path: "/expertise" }}
      />
      <Section labelledBy="areas-title" tone="white">
        <SectionHeading
          id="areas-title"
          eyebrow="Industry capabilities"
          title="Where we add value"
          description="Six areas of capability, with the documented engagements that support them."
        />
        <ul className="mt-14 grid gap-6 md:grid-cols-2">
          {expertiseAreas.map((area, index) => {
            const related = area.projectSlugs.map((slug) => projectBySlug.get(slug)).filter((p) => p !== undefined);
            return (
              <li key={area.slug} id={area.slug} className="scroll-mt-28">
                <Reveal delay={(index % 2) * 0.08} className="card flex h-full flex-col p-8 lg:p-10">
                  <div className="flex items-start gap-5">
                    <IconTile name={area.icon} />
                    <h3 className="mt-1 text-h3">{area.title}</h3>
                  </div>
                  <p className="mt-6 text-[0.975rem] leading-relaxed text-muted">{area.description}</p>
                  <ul className="mt-6 space-y-2.5">
                    {area.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-[0.95rem]">
                        <Icon name="check" size={18} className="mt-0.5 shrink-0 text-accent-500" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  {related.length > 0 && (
                    <div className="mt-auto pt-8">
                      <p className="border-t border-line pt-5 font-display text-xs font-bold tracking-[0.12em] text-muted uppercase">
                        Documented experience
                      </p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {related.map((project) => (
                          <li key={project.slug}>
                            <Link
                              href={`/projects#${project.slug}`}
                              title={project.organisation}
                              className="inline-flex items-center gap-1 rounded-sm bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                            >
                              {project.acronym === "Supply" ? project.title : project.acronym}
                              <Icon name="arrowUpRight" size={12} />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Section>
      <FinalCta />
    </>
  );
}
