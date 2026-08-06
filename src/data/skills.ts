export type SkillGroup = {
  name: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    name: "Languages",
    skills: ["Java", "Python", "C++", "C#", "TypeScript", "JavaScript", "SQL", "HTML/CSS"],
  },
  {
    name: "Frameworks & Backend",
    skills: [
      "Spring Boot",
      "React",
      "React Native",
      "Node.js",
      "Express",
      "GraphQL",
      "REST APIs",
      "Kafka (event streaming)",
      "Scheduled batch jobs",
    ],
  },
  {
    name: "Databases",
    skills: [
      "MySQL",
      "Schema design (3NF/BCNF)",
      "Stored procedures",
      "Triggers",
      "Transactions",
      "Views",
    ],
  },
  {
    name: "Testing & QA",
    skills: [
      "Selenium (Page Object Model)",
      "Cucumber / BDD",
      "REST Assured",
      "JUnit 5",
      "SDLC / STLC",
      "Root-cause analysis",
    ],
  },
  {
    name: "Cloud & Tools",
    skills: [
      "AWS",
      "Azure",
      "Google Cloud Platform",
      "Observability / monitoring",
      "Git",
      "Maven",
      "Jira",
      "Bash",
    ],
  },
];

/** Headline technologies, used by the scrolling marquee under the hero. */
export const marqueeSkills = [
  "Java",
  "Spring Boot",
  "Kafka",
  "React",
  "TypeScript",
  "Next.js",
  "Node.js",
  "PostgreSQL",
  "MySQL",
  "REST APIs",
  "GraphQL",
  "AWS",
  "Azure",
  "Maven",
  "Git",
  "JUnit 5",
  "Selenium",
  "Python",
];
