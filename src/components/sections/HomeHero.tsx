import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Icon } from "@/components/ui/Icon";
import { HeroPanel } from "./HeroPanel";

const proofPoints = ["Established December 2017", "Bengaluru headquartered", "ISO 9001 and ISO 45001 certification history"];

export function HomeHero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-navy-900 pt-32 pb-20 text-white sm:pt-36 lg:pt-40 lg:pb-28"
    >
      <div aria-hidden className="bg-grid-dark absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="absolute -top-40 -right-40 -z-10 size-[38rem] rounded-full bg-blue-600/25 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-48 left-1/3 -z-10 size-96 rounded-full bg-accent-500/10 blur-3xl"
      />
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-6">
        <div className="relative z-10 lg:col-span-7">
          <p className="eyebrow mb-6 flex items-center gap-3 text-accent-400!">
            <span aria-hidden className="h-px w-8 bg-current" />
            Manpower · Recruitment · Commercial Services
          </p>
          <h1 id="hero-title" className="text-display text-white!">
            Building Stronger Workforces.{" "}
            <span className="text-accent-400">Delivering Reliable Solutions.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lead text-blue-100/80">
            {siteConfig.shortName} delivers dependable manpower, recruitment, and commercial
            solutions, supporting organisations with quality-driven services across Karnataka.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href="/services" size="lg">
              Explore Our Services
            </ButtonLink>
            <ButtonLink href="/contact" size="lg" variant="ghost-light" icon="phone">
              Contact Us
            </ButtonLink>
          </div>
          <ul className="mt-12 grid gap-3 border-t border-white/10 pt-8 text-sm text-blue-100/80 sm:grid-cols-3 sm:gap-6">
            {proofPoints.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <Icon name="check" size={18} className="mt-0.5 shrink-0 text-accent-400" />
                {point}
              </li>
            ))}
          </ul>
        </div>
        <div className="mx-auto w-full max-w-md sm:max-w-lg lg:col-span-5 lg:max-w-none lg:pl-8">
          <HeroPanel />
        </div>
      </Container>
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-accent-500/60 to-transparent"
      />
    </section>
  );
}
