import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { CertificationList } from "@/components/sections/CertificationList";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata = buildMetadata({
  title: "Certifications",
  description:
    "ND Management has been certified to ISO 9001:2015 for quality management and ISO 45001:2018 for occupational health and safety management.",
  path: "/certifications",
});

export default function CertificationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Certifications"
        title="Certified management systems"
        description="Our quality and occupational health and safety management systems have been certified to international ISO standards."
        crumb={{ name: "Certifications", path: "/certifications" }}
      />
      <Section labelledBy="certs-title" tone="surface">
        <SectionHeading
          id="certs-title"
          eyebrow="ISO standards"
          title="Our certifications"
          description="Details of each standard are below. For a copy of a certificate or confirmation of its current status, contact us."
          className="mb-12"
        />
        <CertificationList detailed />
        <div className="mt-10 flex items-start gap-4 rounded-lg border border-line bg-white p-6 text-[0.95rem] text-muted">
          <Icon name="mail" size={22} className="mt-0.5 shrink-0 text-blue-600" />
          <p>
            To request certificate copies for a tender or vendor registration, email{" "}
            <a href={`mailto:${siteConfig.contact.email}?subject=Certificate%20request`} className="font-semibold text-blue-600 underline-offset-2 hover:underline">
              {siteConfig.contact.email}
            </a>{" "}
            or call{" "}
            <a href={`tel:${siteConfig.contact.phoneE164}`} className="font-semibold text-blue-600 underline-offset-2 hover:underline">
              {siteConfig.contact.phoneDisplay}
            </a>
            .
          </p>
        </div>
      </Section>
      <FinalCta />
    </>
  );
}
