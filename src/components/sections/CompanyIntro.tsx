import { introduction } from "@/data/company";
import { companyPhotos } from "@/data/media";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { BrandPanel } from "./BrandPanel";
import { PhotoMosaic } from "./PhotoMosaic";

export function CompanyIntro({ showLink = true }: { showLink?: boolean }) {
  return (
    <Section labelledBy="intro-title" tone="white">
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-6">
          <SectionHeading id="intro-title" eyebrow="About ND Management" title={introduction.heading} />
          <div className="mt-6 space-y-5 text-[1.0625rem] leading-relaxed text-muted">
            {introduction.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
          {showLink && <ArrowLink href="/about" className="mt-8">More about our company</ArrowLink>}
        </Reveal>
        <Reveal className="lg:col-span-6" delay={0.1}>
          {companyPhotos.length > 0 ? <PhotoMosaic photos={companyPhotos} /> : <BrandPanel />}
        </Reveal>
      </div>
    </Section>
  );
}
