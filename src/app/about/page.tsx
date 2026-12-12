import { buildMetadata } from "@/lib/seo";
import { companyPhotos } from "@/data/media";
import { PageHero } from "@/components/layout/PageHero";
import { CompanyIntro } from "@/components/sections/CompanyIntro";
import { Timeline } from "@/components/sections/Timeline";
import { VisionMission } from "@/components/sections/VisionMission";
import { CoreValues } from "@/components/sections/CoreValues";
import { ApproachQuality } from "@/components/sections/ApproachQuality";
import { FinalCta } from "@/components/sections/FinalCta";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Gallery } from "@/components/ui/Gallery";

export const metadata = buildMetadata({
  title: "About Us",
  description:
    "ND Management was established in Bengaluru in December 2017. Learn about our history, vision, values and approach to manpower and commercial services in Karnataka.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="A Bengaluru company built on dependable service"
        description="Since December 2017, ND Management has supplied manpower, recruitment and commercial services to organisations across Karnataka."
        crumb={{ name: "About Us", path: "/about" }}
      />
      <CompanyIntro showLink={false} />
      <Timeline />
      <VisionMission />
      <CoreValues />
      <ApproachQuality />
      {companyPhotos.length > 0 && (
        <Section labelledBy="gallery-title" tone="surface">
          <SectionHeading id="gallery-title" eyebrow="Our office and team" title="Inside ND Management" />
          <div className="mt-10">
            <Gallery images={companyPhotos} label="Office and team photographs" />
          </div>
        </Section>
      )}
      <FinalCta />
    </>
  );
}
