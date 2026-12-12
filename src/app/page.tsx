import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { HomeHero } from "@/components/sections/HomeHero";
import { CompanyIntro } from "@/components/sections/CompanyIntro";
import { Highlights } from "@/components/sections/Highlights";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { ProjectShowcase } from "@/components/sections/ProjectShowcase";
import { PresencePreview } from "@/components/sections/PresencePreview";
import { CertificationsPreview } from "@/components/sections/CertificationsPreview";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata = buildMetadata({
  title: `${siteConfig.name} | Manpower Supply and Recruitment in Bengaluru, Karnataka`,
  description:
    "ND Management provides manpower supply, recruitment and staffing, HR solutions, and electronic goods and digital infrastructure supply across Karnataka. Based on MG Road, Bengaluru, since 2017.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <CompanyIntro />
      <Highlights />
      <ServicesGrid />
      <WhyChoose />
      <ProjectShowcase />
      <PresencePreview />
      <CertificationsPreview />
      <FinalCta />
    </>
  );
}
