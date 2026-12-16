import { Reveal } from "@/components/ui/Reveal";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <Reveal index={0}>
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-10 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <div className="flex flex-col gap-2">
            <p className="font-mono text-xs text-text-secondary">
              © {new Date().getFullYear()} {site.name}
            </p>
            <p className="text-sm text-text-secondary">{site.location}</p>
          </div>
          <ul className="flex flex-wrap items-center gap-3">
            {site.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="me noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-border bg-surface text-text-secondary transition-colors duration-200 hover:bg-surface-muted hover:text-text"
                >
                  <SocialIcon label={social.label} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </footer>
  );
}
