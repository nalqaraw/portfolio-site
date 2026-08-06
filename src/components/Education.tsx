import { education, honors } from "@/data/education";
import { Reveal } from "./Reveal";

export function Education() {
  return (
    <section id="education" className="mx-auto max-w-4xl border-t border-line px-6 py-14">
      <Reveal>
        <h2 className="mb-6 text-2xl font-bold">Education</h2>

        <ol className="flex flex-col gap-6">
          {education.map((entry) => (
            <li key={entry.degree} className="border-l-2 border-line pl-4">
              <h3 className="font-semibold">{entry.degree}</h3>
              <p className="text-sm text-muted">
                {entry.org ? `${entry.org} · ` : ""}
                {entry.period}
              </p>
              {entry.note && <p className="mt-1 text-sm text-muted">{entry.note}</p>}
            </li>
          ))}
        </ol>

        <h3 className="mt-8 mb-3 text-xs font-semibold uppercase tracking-wide text-muted">
          Honors &amp; Awards
        </h3>
        <div className="flex flex-wrap gap-2">
          {honors.map((honor) => (
            <span
              key={honor}
              className="rounded-full border border-line bg-surface px-3 py-1 text-sm"
            >
              {honor}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
