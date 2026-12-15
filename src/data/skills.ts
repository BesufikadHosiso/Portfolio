export type SkillGroup = {
  label: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    label: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "SQL"],
  },
  {
    label: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS v4", "React Router"],
  },
  {
    label: "Backend & Database",
    items: ["Next.js Server Actions", "Express.js", "Supabase", "PostgreSQL", "Firebase"],
  },
  {
    label: "Engineering",
    items: [
      "Application architecture",
      "Authentication",
      "Authorization",
      "Data modeling",
      "API integration",
      "Debugging",
      "Deployment",
    ],
  },
  {
    label: "Tools",
    items: ["Git", "GitHub", "Vercel"],
  },
];
