import { education, honors } from "@/data/education";
import { Reveal } from "./Reveal";

export function Education() {
  return (
    <section
      id="education"
      className="mx-auto max-w-4xl border-t border-black/10 px-6 py-14 dark:border-white/10"
    >
      <Reveal>
        <h2 className="mb-6 text-2xl font-bold">Education</h2>

        <ol className="flex flex-col gap-6">
          {education.map((entry) => (
            <li
              key={entry.degree}
              className="border-l-2 border-black/10 pl-4 dark:border-white/15"
            >
              <h3 className="font-semibold">{entry.degree}</h3>
              <p className="text-sm text-black/50 dark:text-white/50">
                {entry.org ? `${entry.org} · ` : ""}
                {entry.period}
              </p>
              {entry.note && (
                <p className="mt-1 text-sm text-black/70 dark:text-white/70">{entry.note}</p>
              )}
            </li>
          ))}
        </ol>

        <h3 className="mt-8 mb-3 text-xs font-semibold uppercase tracking-wide text-black/50 dark:text-white/50">
          Honors &amp; Awards
        </h3>
        <div className="flex flex-wrap gap-2">
          {honors.map((honor) => (
            <span
              key={honor}
              className="rounded-full border border-black/10 bg-black/[0.03] px-3 py-1 text-sm dark:border-white/10 dark:bg-white/[0.06]"
            >
              {honor}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
