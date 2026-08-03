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
    name: "Frameworks",
    skills: ["React", "React Native", "Node.js", "Express", "GraphQL", "REST APIs"],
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
      "Google Cloud Platform",
      "Heroku",
      "Git",
      "Maven",
      "NGINX",
      "Figma",
      "Jira",
      "Bash",
    ],
  },
];
