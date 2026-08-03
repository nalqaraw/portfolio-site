export type Project = {
  slug: string;
  title: string;
  description: string;
  categories: string[];
  tags: string[];
  repoUrl?: string;
  liveUrl?: string;
  status: "done" | "in-progress" | "planned";
};

// Real project, built in the sibling `td-qe-portfolio` repo.
// TODO: update repoUrl once that repo is pushed to GitHub.
export const projects: Project[] = [
  {
    slug: "td-qe-portfolio",
    title: "Test Automation Framework (Java)",
    description:
      "Multi-module Maven project: custom exception hierarchy and value objects in core Java, " +
      "a Selenium Page Object Model suite, Cucumber/Gherkin BDD scenarios on top of it, and a " +
      "REST Assured API test layer with schema validation.",
    categories: ["Backend", "Testing & QA"],
    tags: ["Java", "Selenium", "Cucumber", "REST Assured", "JUnit 5", "Maven"],
    repoUrl: "https://github.com/your-handle/td-qe-portfolio",
    status: "in-progress",
  },
  {
    slug: "portfolio-site",
    title: "This Portfolio Site",
    description:
      "This site itself: Next.js (App Router) + TypeScript + Tailwind CSS, with dark mode, " +
      "client-side project filtering, and scroll-reveal animations.",
    categories: ["Frontend"],
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    status: "done",
  },
  // TODO: add your other real projects here. Example shape:
  // {
  //   slug: "project-slug",
  //   title: "Project Title",
  //   description: "What it does and what you built.",
  //   categories: ["Backend"],
  //   tags: ["Spring Boot", "Kafka", "PostgreSQL"],
  //   repoUrl: "https://github.com/your-handle/project-slug",
  //   liveUrl: "https://project-slug.example.com",
  //   status: "done",
  // },
];

export const allCategories = Array.from(
  new Set(projects.flatMap((p) => p.categories))
).sort();
