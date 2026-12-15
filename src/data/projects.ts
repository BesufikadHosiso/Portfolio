export type ProjectMedia = {
  type: "image" | "video";
  src: string;
  alt: string;
  poster?: string;
  width: number;
  height: number;
};

export type ProjectLinks = {
  live?: string;
  github?: string;
};

export type Project = {
  slug: string;
  title: string;
  oneLineSummary: string;
  description: string;
  role: string;
  year?: string;
  status?: string;
  tags: string[];
  links: ProjectLinks;
  media: ProjectMedia[];
  highlights: string[];
  challenges?: string[];
  outcome?: string;
};

export const projects: Project[] = [
  {
    slug: "habeshaskills",
    title: "HabeshaSkills",
    oneLineSummary:
      "A multi-role platform connecting Ethiopian traditional-skill practitioners, youth builders, and investors.",
    description:
      "HabeshaSkills is a full-stack platform built to connect Ethiopian traditional-skill practitioners, youth builders, and investors. The product includes role-based access, onboarding, administrative approval workflows, and real-time team communication.",
    role: "Full Stack Developer",
    year: "Oct 20, 2026",
    status: "In progress",
    tags: ["Next.js 16", "TypeScript", "Tailwind CSS v4", "Supabase", "PostgreSQL", "Auth", "Realtime"],
    links: {
      live: "https://habeshaskills.vercel.app",
    },
    media: [
      {
        type: "image",
        src: "/assets/projects/habeshaskills/cover.png",
        alt: "HabeshaSkills platform interface screenshot",
        width: 1363,
        height: 684,
      },
    ],
    highlights: [
      "Independently engineered a full-stack platform connecting Ethiopian traditional-skill practitioners, youth builders, and investors.",
      "Designed PostgreSQL data models and Row-Level Security policies to enforce data access permissions across three user roles.",
      "Implemented authentication, two-step onboarding, and administrative approval workflows using Next.js Server Actions.",
      "Integrated Supabase Realtime to synchronize team conversations across users and database state.",
      "Diagnosed cross-stack issues including recursive RLS policies, missing database permissions, and Tailwind CSS v4 token conflicts.",
    ],
  },
  {
    slug: "levelgit",
    title: "LevelGit",
    oneLineSummary: "A focused Git learning and habit-tracking app that works offline.",
    description:
      "LevelGit is a frontend application for tracking coding habits and learning progress. It combines local-first state management with practical tools like a streak heatmap, focus timer, commit log, growth statistics, and a learning path tracker.",
    role: "Frontend Developer",
    year: "Jan 8, 2026",
    tags: ["React 19", "Tailwind CSS v4", "React Router"],
    links: {
      live: "https://levelgit.vercel.app",
    },
    media: [
      {
        type: "video",
        src: "/assets/projects/levelgit/demo.webm",
        poster: "/assets/projects/levelgit/poster.jpg",
        alt: "LevelGit app demo video",
        width: 1920,
        height: 1080,
      },
    ],
    highlights: [
      "Architected application state with Context API and useReducer, persisted through localStorage.",
      "Developed five features: streak heatmap, focus timer, commit log, growth statistics, and learning path tracker.",
      "Implemented offline functionality without backend dependencies or account registration.",
    ],
  },
  {
    slug: "dollar-birr-tracker",
    title: "Dollar Birr Tracker",
    oneLineSummary: "A USD-to-ETB dashboard comparing official bank and parallel market rates.",
    description:
      "Dollar Birr Tracker is a frontend dashboard that integrates third-party exchange-rate APIs to compare USD-to-ETB rates across official bank and parallel market sources. It presents daily market information in a clear, practical interface.",
    role: "Frontend Developer",
    year: "Apr 19, 2025",
    tags: ["JavaScript", "HTML", "CSS", "API Integration"],
    links: {},
    media: [],
    highlights: [
      "Integrated third-party exchange-rate APIs into a USD-to-ETB dashboard with official bank and parallel market comparisons.",
      "Delivered six features, including daily market statistics, a trend chart, and a currency converter.",
    ],
  },
  {
    slug: "adelphos-high-school-website",
    title: "Adelphos High School Website",
    oneLineSummary: "A responsive school information website for students and alumni.",
    description:
      "A responsive information platform for Adelphos High School, designed to help students and alumni find announcements, events, and school resources. Feedback is delivered by email through FormSubmit without a maintained backend server.",
    role: "Frontend Developer",
    year: "Mar 20, 2026",
    tags: ["React", "Tailwind CSS", "FormSubmit"],
    links: {
      live: "https://adelphoshighschool.vercel.app",
    },
    media: [
      {
        type: "video",
        src: "/assets/projects/adelphos-high-school-website/demo.webm",
        poster: "/assets/projects/adelphos-high-school-website/poster.jpg",
        alt: "Adelphos High School website demo video",
        width: 1920,
        height: 1080,
      },
    ],
    highlights: [
      "Developed a responsive information platform for students and alumni featuring announcements, events, and school resources.",
      "Integrated FormSubmit to send feedback directly to the school's email without maintaining a backend server.",
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getProjectIndex(slug: string): number {
  return projects.findIndex((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  previous?: Project;
  next?: Project;
} {
  const index = getProjectIndex(slug);
  if (index === -1) return {};
  return {
    previous: index > 0 ? projects[index - 1] : undefined,
    next: index < projects.length - 1 ? projects[index + 1] : undefined,
  };
}
