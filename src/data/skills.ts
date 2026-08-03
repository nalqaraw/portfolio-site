export type SkillGroup = {
  name: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  { name: "Languages", skills: ["Java", "JavaScript", "TypeScript", "Python", "C++"] },
  { name: "Backend", skills: ["Spring Boot", "Kafka", "REST APIs", "Node.js"] },
  { name: "Frontend", skills: ["React", "Next.js", "Tailwind CSS"] },
  { name: "Testing & QA", skills: ["JUnit 5", "Selenium", "Cucumber (BDD)", "REST Assured"] },
  { name: "Tools", skills: ["Git", "Maven", "Docker", "Jenkins"] },
];
