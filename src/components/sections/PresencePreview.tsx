import { presenceLocations } from "@/data/presence";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Icon } from "@/components/ui/Icon";
import { KarnatakaMap } from "@/components/presence/KarnatakaMap";
import { MapMarkers } from "@/components/presence/MapMarkers";

export function PresencePreview() {
  return (
    <Section labelledBy="presence-title" tone="white" className="overflow-hidden">
      <div aria-hidden className="bg-grid-light absolute inset-y-0 right-0 w-full lg:w-1/2" />
      <div className="relative grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            id="presence-title"
            eyebrow="Our presence"
            title="Headquartered in Bengaluru, working across Karnataka"
            description="From our head office on MG Road, we deploy and support teams for clients in Bengaluru and in other parts of the state, including Hubballi-Dharwad."
          />
          <ul className="mt-8 space-y-3">
            {presenceLocations.map((location) => (
              <li key={location.id} className="flex items-center gap-3 text-[0.95rem]">
                <span
                  aria-hidden
                  className={`size-3 rounded-full ring-4 ${location.kind === "headquarters" ? "bg-accent-500 ring-accent-100" : "bg-navy-900 ring-blue-100"}`}
                />
                <span className="font-semibold text-navy-900">{location.city}</span>
                <span className="text-muted">{location.kind === "headquarters" ? "Head office" : "Operations"}</span>
              </li>
            ))}
          </ul>
          <ButtonLink href="/presence" variant="outline" className="mt-10" icon="map">
            Explore our presence
          </ButtonLink>
        </div>
        <div className="lg:col-span-7">
          <KarnatakaMap
            highlighted={presenceLocations.map((location) => location.district)}
            className="max-w-xl"
          >
            <MapMarkers locations={presenceLocations} />
          </KarnatakaMap>
          <p className="mt-4 flex items-center justify-center gap-2 text-xs text-muted">
            <Icon name="pin" size={14} />
            Hover over or focus a marker for details. District boundaries: Census 2011.
          </p>
        </div>
      </div>
    </Section>
  );
}
