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
    <section
      id="projects"
      className="mx-auto max-w-4xl border-t border-black/10 px-6 py-14 dark:border-white/10"
    >
      <Reveal>
        <h2 className="mb-6 text-2xl font-bold">Projects</h2>

        <div className="mb-8 flex flex-wrap gap-2">
          {["All", ...allCategories].map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                activeCategory === category
                  ? "bg-blue-600 text-white"
                  : "border border-black/10 text-black/70 hover:border-black/30 dark:border-white/15 dark:text-white/70 dark:hover:border-white/30"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {filtered.map((project) => (
            <article
              key={project.slug}
              className="flex flex-col gap-3 rounded-xl border border-black/10 p-5 shadow-sm dark:border-white/10"
            >
              <div>
                <h3 className="font-semibold">{project.title}</h3>
                <p className="mt-0.5 text-xs font-medium uppercase tracking-wide text-black/45 dark:text-white/45">
                  {project.context} · {project.year}
                </p>
              </div>

              <p className="text-sm text-black/70 dark:text-white/70">{project.description}</p>

              {project.highlights && (
                <ul className="list-disc space-y-1.5 pl-4 text-sm text-black/60 dark:text-white/60">
                  {project.highlights.map((highlight, i) => (
                    <li key={i}>{highlight}</li>
                  ))}
                </ul>
              )}

              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-blue-600/10 px-2.5 py-0.5 text-xs font-medium text-blue-700 dark:bg-blue-400/10 dark:text-blue-300"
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
                      className="text-blue-600 hover:underline dark:text-blue-400"
                    >
                      View code
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline dark:text-blue-400"
                    >
                      Live demo
                    </a>
                  )}
                </div>
              )}
            </article>
          ))}

          {filtered.length === 0 && (
            <p className="text-sm text-black/50 dark:text-white/50">
              No projects in this category yet.
            </p>
          )}
        </div>
      </Reveal>
    </section>
  );
}
