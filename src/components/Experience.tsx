import { experience } from "@/data/experience";
import { Reveal } from "./Reveal";

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-4xl border-t border-line px-6 py-14">
      <Reveal>
        <h2 className="mb-6 text-2xl font-bold">Experience</h2>
        <ol className="flex flex-col gap-6">
          {experience.map((entry, i) => (
            <li key={i} className="border-l-2 border-line pl-4">
              <h3 className="font-semibold">
                {entry.role} — {entry.org}
              </h3>
              <p className="mb-1 text-sm text-muted">{entry.period}</p>
              <ul className="list-disc space-y-1 pl-4 text-sm text-muted">
                {entry.bullets.map((bullet, j) => (
                  <li key={j}>{bullet}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
