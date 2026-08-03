export type ExperienceEntry = {
  role: string;
  org: string;
  period: string;
  bullets: string[];
};

// TODO: replace with your real work/education history.
export const experience: ExperienceEntry[] = [
  {
    role: "Role Title",
    org: "Company / Organization",
    period: "Month Year – Present",
    bullets: [
      "One line on scope or impact.",
      "One line on a specific contribution or result.",
    ],
  },
];
