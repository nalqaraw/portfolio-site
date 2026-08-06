"use client";

import { useMemo, useState } from "react";
import { allCategories, projects } from "@/data/projects";
import { Reveal } from "./Reveal";

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filtered = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((p) => p.categories.includes(activeCategory));
  }, [activeCategory]);

  return (
    <section id="projects" className="mx-auto max-w-4xl border-t border-line px-6 py-14">
      <Reveal>
        <h2 className="mb-6 text-2xl font-bold">Projects</h2>

        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
          {["All", ...allCategories].map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                activeCategory === category
                  ? "bg-accent-solid text-accent-fg"
                  : "border border-line text-muted hover:border-muted hover:text-foreground"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {filtered.map((project, i) => (
            <article
              key={project.slug}
              className="stagger-item card-hover flex flex-col gap-3 rounded-xl border border-line bg-surface p-5 shadow-sm"
              style={{ "--i": i } as React.CSSProperties}
            >
              <div>
                <h3 className="font-semibold">{project.title}</h3>
                <p className="mt-0.5 text-xs font-medium uppercase tracking-wide text-muted">
                  {project.context} · {project.year}
                </p>
              </div>

              <p className="text-sm text-muted">{project.description}</p>

              {project.highlights && (
                <ul className="list-disc space-y-1.5 pl-4 text-sm text-muted">
                  {project.highlights.map((highlight, i) => (
                    <li key={i}>{highlight}</li>
                  ))}
                </ul>
              )}

              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent-soft-fg"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {(project.repoUrl || project.liveUrl) && (
                <div className="mt-auto flex gap-4 pt-1 text-sm font-medium">
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:underline"
                    >
                      View code
                      <span className="sr-only"> for {project.title} (opens in a new tab)</span>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:underline"
                    >
                      Live demo
                      <span className="sr-only"> of {project.title} (opens in a new tab)</span>
                    </a>
                  )}
                </div>
              )}
            </article>
          ))}

          {filtered.length === 0 && (
            <p className="text-sm text-muted">No projects in this category yet.</p>
          )}
        </div>
      </Reveal>
    </section>
  );
}
