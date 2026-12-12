import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbJsonLd } from "@/lib/structured-data";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  /** Breadcrumb label and path of the current page. */
  crumb: { name: string; path: string };
  aside?: ReactNode;
};

/** Navy introduction band shared by all inner pages. */
export function PageHero({ eyebrow, title, description, crumb, aside }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-navy-900 pt-36 pb-20 text-white sm:pt-40 lg:pb-24">
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, crumb])} />
      <div aria-hidden className="bg-grid-dark absolute inset-0" />
      <div
        aria-hidden
        className="absolute -top-40 -right-40 size-[38rem] rounded-full bg-blue-600/25 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-48 left-1/3 size-96 rounded-full bg-accent-500/10 blur-3xl"
      />
      <Container className="relative">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex items-center gap-2 text-sm text-blue-100/70">
            <li>
              <Link href="/" className="hover:text-white">
                Home
              </Link>
            </li>
            <li aria-hidden>
              <Icon name="chevronRight" size={14} />
            </li>
            <li aria-current="page" className="text-white">
              {crumb.name}
            </li>
          </ol>
        </nav>
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-5 flex items-center gap-3 text-accent-400!">
              <span aria-hidden className="h-px w-8 bg-current" />
              {eyebrow}
            </p>
            <h1 className="text-h1 text-white!">{title}</h1>
            <p className="mt-6 max-w-2xl text-lead text-blue-100/80">{description}</p>
          </div>
          {aside && <div className="lg:col-span-5">{aside}</div>}
        </div>
      </Container>
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-accent-500/60 to-transparent"
      />
    </section>
  );
}
