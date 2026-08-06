import { skillGroups } from "@/data/skills";
import { Reveal } from "./Reveal";

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-4xl border-t border-line px-6 py-14">
      <Reveal>
        <h2 className="mb-6 text-2xl font-bold">Skills</h2>
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          {skillGroups.map((group, groupIndex) => (
            <div key={group.name}>
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted">
                {group.name}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill, i) => (
                  <span
                    key={skill}
                    className="stagger-item rounded-full border border-line bg-surface px-3 py-1 text-sm transition-colors hover:border-accent hover:text-accent"
                    style={{ "--i": groupIndex * 2 + i } as React.CSSProperties}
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
