import Link from "next/link";
import { cacheLife } from "next/cache";
import { companyNav, formattedAddress, mainNav, siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/Icon";

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

const quickLinks = [
  ...mainNav.filter((item) => item.href !== "/contact"),
  ...companyNav.filter((item) => ["/presence", "/certifications"].includes(item.href)),
];

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-5 font-display text-xs font-bold tracking-[0.14em] text-white! uppercase">
      {children}
    </h2>
  );
}

export function Footer() {
  const { contact } = siteConfig;
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-blue-100/75">
      <div aria-hidden className="bg-grid-dark absolute inset-0 opacity-60" />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-accent-500/70 to-transparent"
      />
      <Container className="relative">
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-20">
          <div className="lg:col-span-4">
            <Logo tone="light" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed">
              {siteConfig.shortName} provides manpower supply, recruitment and staffing, HR
              solutions, and electronic goods and digital infrastructure supply to organisations
              across Karnataka. Established in Bengaluru in {siteConfig.founded.label}.
            </p>
          </div>

          <nav aria-label="Footer quick links" className="lg:col-span-2">
            <FooterHeading>Company</FooterHeading>
            <ul className="space-y-3 text-sm">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer services" className="lg:col-span-3">
            <FooterHeading>Services</FooterHeading>
            <ul className="space-y-3 text-sm">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <FooterHeading>Contact</FooterHeading>
            <ul className="space-y-4 text-sm">
              <li>
                <a
                  href={`tel:${contact.phoneE164}`}
                  className="flex gap-3 transition-colors hover:text-white"
                >
                  <Icon name="phone" size={18} className="mt-0.5 shrink-0 text-accent-400" />
                  {contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="flex gap-3 break-all transition-colors hover:text-white"
                >
                  <Icon name="mail" size={18} className="mt-0.5 shrink-0 text-accent-400" />
                  {contact.email}
                </a>
              </li>
              <li>
                <a
                  href={contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-3 transition-colors hover:text-white"
                >
                  <Icon name="pin" size={18} className="mt-0.5 shrink-0 text-accent-400" />
                  <address className="not-italic">
                    {formattedAddress.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                    <span className="sr-only"> (opens Google Maps in a new tab)</span>
                  </address>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 py-7 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> {siteConfig.name}. All rights reserved.
          </p>
          <p>Bengaluru, Karnataka, India</p>
        </div>
      </Container>
    </footer>
  );
}
