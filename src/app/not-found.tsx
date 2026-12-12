import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="relative bg-navy-900 pt-40 pb-28 text-white">
      <div aria-hidden className="bg-grid-dark absolute inset-0" />
      <Container className="relative max-w-2xl text-center">
        <p className="eyebrow text-accent-400!">Error 404</p>
        <h1 className="mt-4 text-h1 text-white!">This page could not be found</h1>
        <p className="mt-5 text-lead text-blue-100/80">
          The page may have moved. Use the links below to continue.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/contact" variant="ghost-light">
            Contact us
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
