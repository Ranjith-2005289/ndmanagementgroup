/**
 * Single source of truth for company identity, contact details and navigation.
 * Update values here; every page, the footer, metadata and structured data read from it.
 */

// Set NEXT_PUBLIC_SITE_URL to the canonical domain (read at build time). On Vercel
// it falls back to the project's production domain, so a deploy never ships
// localhost in canonical URLs, the sitemap or structured data.
const vercelProductionHost = process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL;
const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (vercelProductionHost ? `https://${vercelProductionHost}` : "http://localhost:3000");

export const siteConfig = {
  name: "ND MANAGEMENT",
  shortName: "ND Management",
  url: rawSiteUrl.replace(/\/$/, ""),
  tagline: "Manpower, recruitment and commercial services",
  description:
    "ND Management is a Bengaluru-based provider of manpower supply, recruitment and staffing, HR solutions, and electronic goods and digital infrastructure supply, serving organisations across Karnataka since 2017.",
  founded: { year: 2017, month: 12, label: "December 2017" },
  areaServed: "Karnataka, India",

  contact: {
    phoneDisplay: "+91 93532 44942",
    phoneE164: "+919353244942",
    email: "info@ndmanagementgroup.com",
    /** Where website enquiries are delivered when CONTACT_EMAIL is not set. */
    enquiryInbox: "ndmanagementhr@gmail.com",
    address: {
      lines: ["Unit No. 506, 5th Floor, B Wing", "Mittal Towers, MG Road"],
      locality: "Bengaluru",
      postalCode: "560001",
      region: "Karnataka",
      country: "India",
      countryCode: "IN",
    },
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Mittal+Towers+MG+Road+Bengaluru+560001",
    /** Set a confirmed WhatsApp Business number (E.164, digits only) to show a WhatsApp link. */
    whatsappNumber: null as string | null,
  },
} as const;

export const formattedAddress = [
  ...siteConfig.contact.address.lines,
  `${siteConfig.contact.address.locality} - ${siteConfig.contact.address.postalCode}`,
  `${siteConfig.contact.address.region}, ${siteConfig.contact.address.country}`,
];

export type NavItem = { label: string; href: string };

/** Primary navigation (header). */
export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Expertise", href: "/expertise" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

/** Secondary pages, linked from the footer and from sections. */
export const companyNav: NavItem[] = [
  { label: "About Us", href: "/about" },
  { label: "Our Expertise", href: "/expertise" },
  { label: "Projects & Experience", href: "/projects" },
  { label: "Our Presence", href: "/presence" },
  { label: "Certifications", href: "/certifications" },
  { label: "Contact Us", href: "/contact" },
];
