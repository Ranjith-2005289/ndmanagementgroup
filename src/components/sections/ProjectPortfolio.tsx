"use client";

import { useState } from "react";
import { projectCategories, projects, type ServiceCategory } from "@/data/projects";
import { Icon } from "@/components/ui/Icon";
import { Gallery } from "@/components/ui/Gallery";

type Filter = ServiceCategory | "All";

/** Filterable list of documented engagements, with photo galleries where photos exist. */
export function ProjectPortfolio() {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = filter === "All" ? projects : projects.filter((project) => project.category === filter);
  const filters: Filter[] = ["All", ...projectCategories];

  return (
    <>
      <div role="group" aria-label="Filter projects by service category" className="flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={filter === item}
            onClick={() => setFilter(item)}
            className={`rounded-md border px-4 py-2 font-display text-sm font-semibold transition-colors ${
              filter === item
                ? "border-navy-900 bg-navy-900 text-white"
                : "border-line bg-white text-navy-800 hover:border-line-strong"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} of {projects.length} projects
      </p>
      <ul className="mt-10 space-y-6">
        {visible.map((project) => (
          <li key={project.slug} id={project.slug} className="scroll-mt-28">
            <article
              aria-labelledby={`${project.slug}-title`}
              className="card grid overflow-hidden md:grid-cols-12"
            >
              <div className="relative flex flex-col justify-between gap-8 overflow-hidden bg-navy-900 p-8 text-white md:col-span-4 lg:p-10">
                <div aria-hidden className="bg-grid-dark absolute inset-0" />
                <div aria-hidden className="absolute -top-12 -right-12 size-28 rotate-45 bg-accent-500/80" />
                <Icon name={project.icon} size={34} className="relative text-accent-400" />
                <div className="relative">
                  <p className="font-display text-4xl font-extrabold tracking-tight">
                    {project.acronym === "Supply" ? "Supply" : project.acronym}
                  </p>
                  <p className="mt-2 text-sm text-blue-100/80">{project.organisation}</p>
                </div>
              </div>
              <div className="p-8 md:col-span-8 lg:p-10">
                <p className="flex flex-wrap gap-2 text-xs font-semibold">
                  <span className="rounded-sm bg-blue-50 px-2.5 py-1 text-blue-700">{project.category}</span>
                  <span className="rounded-sm bg-surface px-2.5 py-1 text-navy-800">{project.sector}</span>
                  <span className="inline-flex items-center gap-1 rounded-sm bg-surface px-2.5 py-1 text-navy-800">
                    <Icon name="pin" size={13} />
                    {project.location}
                  </span>
                </p>
                <h3 id={`${project.slug}-title`} className="mt-5 text-[1.5rem] leading-tight">
                  {project.title}
                </h3>
                <dl className="mt-5 grid gap-4 text-[0.95rem] sm:grid-cols-2">
                  <div>
                    <dt className="font-display text-xs font-bold tracking-[0.12em] text-muted uppercase">Organisation</dt>
                    <dd className="mt-1 text-ink">{project.organisation}</dd>
                  </div>
                  <div>
                    <dt className="font-display text-xs font-bold tracking-[0.12em] text-muted uppercase">Service category</dt>
                    <dd className="mt-1 text-ink">{project.category}</dd>
                  </div>
                </dl>
                <p className="mt-5 leading-relaxed text-muted">{project.description}</p>
                {project.images.length > 0 && (
                  <div className="mt-7">
                    <Gallery images={project.images} label={`${project.title} photographs`} />
                  </div>
                )}
              </div>
            </article>
          </li>
        ))}
      </ul>
    </>
  );
}
