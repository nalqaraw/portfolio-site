export type EducationEntry = {
  degree: string;
  org?: string;
  period: string;
  note?: string;
};

export const education: EducationEntry[] = [
  {
    degree: "Master of Engineering, AI/ML Engineering",
    period: "In Progress",
  },
  {
    degree: "Bachelor of Engineering Science in Software Engineering",
    org: "Western University, London, ON",
    period: "2023",
    note: "Graduated with Distinction",
  },
];

export const honors = [
  "Dean's List (2020–2023)",
  "Scholarship of Excellence (2019)",
  "David Cefai Engineering Award (2022)",
  "IEEE Award (2022)",
];
