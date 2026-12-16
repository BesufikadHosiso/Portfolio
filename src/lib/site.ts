export type NavItem = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

const productionUrl = "https://besufikadhosiso.vercel.app";
const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

function normalizeSiteUrl(url: string): string {
  return url.replace(/\/+$/, "");
}

export const siteUrl =
  process.env.NODE_ENV === "development"
    ? "http://localhost:3000"
    : normalizeSiteUrl(envUrl && envUrl.length > 0 ? envUrl : productionUrl);

export const site = {
  name: "Besufikad Hosiso",
  initials: "BH",
  role: "Full Stack Developer",
  headline: "Building reliable web products across the stack.",
  intro:
    "I build and debug web applications from interface to database, with a focus on clear architecture, secure data access, and maintainable code.",
  about: [
    "Full Stack Developer with 2 years of hands-on experience building and debugging web applications across frontend, backend, and database layers.",
    "I have independently developed a multi-role platform with authentication, PostgreSQL Row-Level Security, and real-time communication. My work focuses on application architecture, database security, root-cause debugging, and evaluating AI-generated code for correctness and maintainability.",
  ],
  location: "Ethiopia",
  email: "besuyeboss@gmail.com",
  description:
    "Portfolio of Besufikad Hosiso, a full stack developer building reliable web applications across frontend, backend, and database layers.",
  locale: "en_US",
  title: "Besufikad Hosiso | Full Stack Developer",
  defaultOgImagePath: "/opengraph-image",
  defaultOgAlt: "Besufikad Hosiso, Full Stack Developer portfolio",
  nav: [
    { label: "About", href: "#about" },
    { label: "Work", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Certifications", href: "#certifications" },
    { label: "Contact", href: "#contact" },
  ] satisfies NavItem[],
  socials: [
    { label: "GitHub", href: "https://github.com/BesufikadHosiso" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/besufikad-hosiso-23a2313aa" },
    { label: "Telegram", href: "https://t.me/besuinpublic" },
  ] satisfies SocialLink[],
} as const;

export type Site = typeof site;
