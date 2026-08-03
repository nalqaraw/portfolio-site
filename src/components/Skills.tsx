import { skillGroups } from "@/data/skills";
import { Reveal } from "./Reveal";

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-4xl border-t border-black/10 px-6 py-14 dark:border-white/10">
      <Reveal>
        <h2 className="mb-6 text-2xl font-bold">Skills</h2>
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.name}>
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-black/50 dark:text-white/50">
                {group.name}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-black/10 bg-black/[0.03] px-3 py-1 text-sm dark:border-white/10 dark:bg-white/[0.06]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
