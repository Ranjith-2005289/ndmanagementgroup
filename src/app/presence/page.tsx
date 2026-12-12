import { buildMetadata } from "@/lib/seo";
import { presenceLocations } from "@/data/presence";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { KarnatakaMap } from "@/components/presence/KarnatakaMap";
import { PresenceExplorer } from "@/components/presence/PresenceExplorer";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata = buildMetadata({
  title: "Our Presence in Karnataka",
  description:
    "ND Management is headquartered on MG Road, Bengaluru, and supports clients across Karnataka, including Hubballi-Dharwad.",
  path: "/presence",
});

export default function PresencePage() {
  return (
    <>
      <PageHero
        eyebrow="Our presence"
        title="Bengaluru headquarters, Karnataka‑wide operations"
        description="From our head office at Mittal Towers on MG Road, we deploy and support teams for clients in Bengaluru and other parts of the state."
        crumb={{ name: "Our Presence", path: "/presence" }}
      />
      <Section labelledBy="map-title" tone="white">
        <SectionHeading
          id="map-title"
          eyebrow="Operating locations"
          title="Where our documented engagements are"
          description="Select a marker or a location to see the work associated with it. Highlighted districts contain an operating location."
          className="mb-14"
        />
        <PresenceExplorer
          locations={presenceLocations}
          map={<KarnatakaMap highlighted={presenceLocations.map((location) => location.district)} className="max-w-2xl" />}
        />
        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-lg border border-line bg-surface p-7 sm:flex-row sm:items-center">
          <p className="max-w-2xl text-[0.95rem] leading-relaxed text-muted">
            Need staff in another district of Karnataka? Tell us the location and the roles, and our
            team will discuss how we can support you.
          </p>
          <ButtonLink href="/contact" variant="secondary" className="shrink-0">
            Discuss a requirement
          </ButtonLink>
        </div>
        <p className="mt-6 text-xs text-muted">District boundaries based on Census 2011 data.</p>
      </Section>
      <FinalCta />
    </>
  );
}
