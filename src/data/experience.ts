export type ExperienceEntry = {
  role: string;
  org: string;
  period: string;
  bullets: string[];
};

export const experience: ExperienceEntry[] = [
  {
    role: "Integrated Resource Officer",
    org: "TD Canada Trust",
    period: "Jul 2019 – Present",
    bullets: [
      "Deliver second-level support and root-cause investigation across Fraud Loss Prevention, Credit Card Services, and Balance Protection Insurance, applying structured troubleshooting and risk assessment while adhering to TD's regulatory and technology control standards.",
      "Resolve complex escalations on systems that manage sensitive customer and account data, consistently meeting resolution targets and contributing to measurable reductions in fraud-related losses.",
      "Partner cross-functionally with technical and business teams in a highly regulated environment, building deep familiarity with internal systems, security protocols, and change-control processes.",
    ],
  },
  {
    role: "Teaching Assistant, AISE3309: Database Management Systems",
    org: "Western University",
    period: "Winter 2025",
    bullets: [
      "Supported third-year software engineering students in entity-relationship data modeling, the relational database model, and structured query language (SQL) across labs and assignments.",
    ],
  },
  {
    role: "Teaching Assistant, SE2250: Software Construction",
    org: "Western University",
    period: "Fall 2024",
    bullets: [
      "Supported second-year software engineering students in Git and GitHub version-control workflows and Unity/C# game-development fundamentals through labs, office hours, and code review.",
    ],
  },
  {
    role: "Design Thinking Cohort Member",
    org: "RBC × Western University",
    period: "Fall 2021",
    bullets: [
      "Collaborated with a cross-functional team to gather requirements and prototype a mobile app for improving financial literacy among young adults; designed UX/UI wireframes in Figma and presented the finished prototype to RBC executives and Western University leadership.",
    ],
  },
];
