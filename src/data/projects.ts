export type Project = {
  slug: string;
  title: string;
  context: string;
  year: string;
  description: string;
  highlights?: string[];
  categories: string[];
  tags: string[];
  repoUrl?: string;
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "java-test-automation-framework",
    title: "Java Test-Automation Framework",
    context: "Personal Project",
    year: "2026",
    description:
      "A multi-module test-automation framework spanning Core Java components, a Selenium Page Object Model, Cucumber/Gherkin BDD, and a REST Assured API-testing layer.",
    highlights: [
      "Diagnosed an intermittent HTTP 418 failure by comparing raw request headers against a working reference call, traced it to a REST Assured content-negotiation default, then fixed and documented the resolution for future maintainers.",
      "Built JSON Schema validation and full CRUD request-chaining tests against a live REST API, plus a custom exception-translation layer for clearer failure diagnostics.",
      "Applied SDLC/STLC discipline including requirements-to-scenario mapping and structured defect documentation.",
    ],
    categories: ["Testing & QA", "Backend"],
    tags: ["Java", "Maven", "Selenium", "Cucumber", "REST Assured", "JUnit 5"],
    repoUrl: "https://github.com/nalqaraw/java-test-automation-framework",
  },
  {
    slug: "dbms-web-interface",
    title: "Database Management System Web Interface",
    context: "Academic Project",
    year: "2023",
    description:
      "A police-records database system integrating 16 data elements, with the schema normalized from 3NF to BCNF.",
    highlights: [
      "Implemented SQL views, triggers, transactions, and stored procedures behind a REST API connecting a React front end to a MySQL back end.",
    ],
    categories: ["Full-Stack", "Databases"],
    tags: ["JavaScript", "Express", "React", "MySQL"],
  },
  {
    slug: "beauty-stamp",
    title: "Beauty & Aesthetics Clinic Website",
    context: "Freelance",
    year: "2026",
    description:
      "A full business website for a beauty and aesthetics clinic, spanning service booking, consultation, financing, and gallery pages.",
    highlights: [
      "Integrated headless commerce, bookings, and member-authentication APIs behind a reusable UI component library, with automated testing via Vitest.",
    ],
    categories: ["Frontend", "Full-Stack"],
    tags: ["Astro", "React", "TypeScript", "Tailwind CSS", "Wix Headless Commerce"],
    // TODO: add liveUrl if the client site is public
  },
  {
    slug: "portfolio-site",
    title: "This Portfolio Site",
    context: "Personal Project",
    year: "2026",
    description:
      "This site: Next.js App Router, TypeScript, and Tailwind CSS, with dark mode, client-side project filtering, and scroll-reveal animations.",
    categories: ["Frontend"],
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    repoUrl: "https://github.com/nalqaraw/portfolio-site",
  },
];

export const allCategories = Array.from(
  new Set(projects.flatMap((p) => p.categories))
).sort();
