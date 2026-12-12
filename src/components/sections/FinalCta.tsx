import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="bg-white py-20 sm:py-24">
      <Container>
        <Reveal className="relative overflow-hidden rounded-lg bg-blue-600 px-7 [&_:focus-visible]:outline-white py-14 text-white sm:px-12 lg:px-16 lg:py-16">
          <div aria-hidden className="bg-grid-dark absolute inset-0 opacity-70" />
          <div aria-hidden className="absolute -top-28 -right-16 size-80 rotate-45 bg-accent-500/90" />
          <div aria-hidden className="absolute -top-28 right-20 size-80 rotate-45 bg-navy-900/25" />
          <div className="relative grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 id="cta-title" className="text-h2 text-white!">
                Let&apos;s Build Something Reliable Together.
              </h2>
              <p className="mt-5 max-w-2xl text-lead text-blue-50/90">
                Looking for dependable manpower and business solutions? Connect with our team to
                discuss your requirements.
              </p>
            </div>
            <div className="flex flex-col gap-4 lg:col-span-4 lg:items-end">
              <ButtonLink href="/contact" size="lg" variant="secondary">
                Contact Our Team
              </ButtonLink>
              <a
                href={`tel:${siteConfig.contact.phoneE164}`}
                className="inline-flex items-center gap-2 font-display text-sm font-semibold text-white/90 hover:text-white"
              >
                <Icon name="phone" size={18} />
                {siteConfig.contact.phoneDisplay}
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
