import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowLink } from "@/components/ui/ButtonLink";
import { CertificationList } from "./CertificationList";

export function CertificationsPreview() {
  return (
    <Section labelledBy="cert-title" tone="surface">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading
            id="cert-title"
            eyebrow="Certifications"
            title="Management systems built on international standards"
            description="ND Management has been certified to ISO standards for quality management and for occupational health and safety."
          />
          <ArrowLink href="/certifications" className="mt-8">
            About our certifications
          </ArrowLink>
        </div>
        <div className="lg:col-span-8">
          <CertificationList />
        </div>
      </div>
    </Section>
  );
}
