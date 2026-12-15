export type SectionCopy = {
  eyebrow: string;
  title: string;
  description: string;
};

/** All user-facing copy lives here so components stay presentational. */
export const content = {
  actions: {
    viewWork: "View work",
    getInTouch: "Get in touch",
    startConversation: "Start a conversation",
    openFullPage: "Open full page",
    viewLive: "Live site",
    viewCode: "Source code",
    nextProject: "Next project",
    previousProject: "Previous project",
    close: "Close",
  },
  contact: {
    emailLabel: "Email",
    note: "The best way to reach me is by email.",
  },
  project: {
    roleLabel: "Role",
    yearLabel: "Year",
    statusLabel: "Status",
    highlightsLabel: "Highlights",
    stackLabel: "Tech stack",
    mediaLabel: "Project media",
    emptyMediaTitle: "Media coming soon",
    emptyMediaDescription:
      "Screenshots or a demo video for this project will be added here.",
  },
  sections: {
    about: {
      eyebrow: "About",
      title: "Practical engineering, clear results.",
      description: "I care about systems that work well and code that stays understandable.",
    },
    projects: {
      eyebrow: "Selected work",
      title: "Projects built with real constraints.",
      description:
        "A selection of frontend and full-stack work, from product platforms to practical tools.",
    },
    skills: {
      eyebrow: "Skills",
      title: "The tools I work with.",
      description: "Technologies and engineering practices I use to build and debug products.",
    },
    certifications: {
      eyebrow: "Certifications",
      title: "Learning, documented.",
      description: "Certificates completed through DataCamp.",
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's build something useful.",
      description: "Open to thoughtful projects and collaborations.",
    },
  } satisfies Record<"about" | "projects" | "skills" | "certifications" | "contact", SectionCopy>,
} as const;
