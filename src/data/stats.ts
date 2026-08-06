import { projects } from "./projects";
import { skillGroups } from "./skills";
import { honors } from "./education";

const languageCount =
  skillGroups.find((g) => g.name === "Languages")?.skills.length ?? 0;

/**
 * Derived from the real content above wherever possible, so these can't drift
 * out of sync with the rest of the site. Years of experience is stated as "5+"
 * to match the wording on the resume.
 */
export const stats = [
  { value: 5, suffix: "+", label: "Years Experience" },
  { value: projects.length, suffix: "", label: "Projects" },
  { value: languageCount, suffix: "", label: "Languages" },
  { value: honors.length, suffix: "", label: "Awards" },
];
