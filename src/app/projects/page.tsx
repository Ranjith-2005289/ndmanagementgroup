import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectPortfolio } from "@/components/sections/ProjectPortfolio";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata = buildMetadata({
  title: "Projects and Experience",
  description:
    "ND Management's documented engagements: manpower for BBMP and HDMC, engineering manpower for BSWML, staffing support for KRDCL, and equipment and digital infrastructure supply.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects and experience"
        title="Engagements with public-sector organisations"
        description="Manpower, staffing and supply work for municipal corporations and state public-sector organisations in Karnataka."
        crumb={{ name: "Projects & Experience", path: "/projects" }}
      />
      <Section labelledBy="portfolio-title" tone="surface">
        <SectionHeading
          id="portfolio-title"
          eyebrow="Portfolio"
          title="Documented engagements"
          description="Filter by service category to see the work most relevant to you."
          className="mb-10"
        />
        <ProjectPortfolio />
      </Section>
      <FinalCta />
    </>
  );
}
