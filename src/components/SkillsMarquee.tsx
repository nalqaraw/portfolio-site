import { marqueeSkills } from "@/data/skills";

/**
 * Continuously scrolling strip of core technologies. The list is rendered
 * twice so the track can loop seamlessly: the animation translates by exactly
 * -50%, at which point the second copy sits where the first began.
 */
export function SkillsMarquee() {
  return (
    <div
      className="marquee relative overflow-hidden border-y border-line py-4"
      role="img"
      aria-label={`Core technologies: ${marqueeSkills.join(", ")}`}
    >
      <div className="marquee-track flex w-max gap-3">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 gap-3" aria-hidden={copy === 1}>
            {marqueeSkills.map((skill) => (
              <li
                key={`${copy}-${skill}`}
                className="rounded-full border border-line bg-surface px-4 py-1.5 text-sm font-medium whitespace-nowrap"
              >
                {skill}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
