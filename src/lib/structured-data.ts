import { siteConfig } from "@/config/site";
import { services } from "@/data/services";

const { contact } = siteConfig;

/** schema.org EmploymentAgency is a LocalBusiness subtype, matching the core business. */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "EmploymentAgency",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    url: siteConfig.url,
    description: siteConfig.description,
    foundingDate: "2017-12",
    telephone: contact.phoneE164,
    email: contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.address.lines.join(", "),
      addressLocality: contact.address.locality,
      postalCode: contact.address.postalCode,
      addressRegion: contact.address.region,
      addressCountry: contact.address.countryCode,
    },
    areaServed: { "@type": "State", name: "Karnataka" },
    hasMap: contact.mapsUrl,
    makesOffer: services.map((service) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: service.title, description: service.summary },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path}`,
    })),
  };
}
