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
      "Kafka",
    ],
  },
  {
    name: "Databases",
    skills: ["MySQL", "PostgreSQL", "Stored procedures", "Triggers", "Transactions", "Views"],
  },
  {
    name: "Testing & QA",
    skills: ["Selenium (Page Object Model)", "Cucumber / BDD", "REST Assured", "JUnit 5"],
  },
  {
    name: "Cloud & Tools",
    skills: ["AWS", "Azure", "Google Cloud Platform", "Git", "Maven", "Jira", "Bash"],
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
