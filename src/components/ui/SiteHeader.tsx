"use client";

import { MobileMenu } from "@/components/ui/MobileMenu";
import { useActiveSection } from "@/hooks/useActiveSection";
import { site } from "@/data/site";

const SECTION_IDS = site.nav.map((item) => item.href.slice(1));

export function SiteHeader() {
  const activeHash = useActiveSection(SECTION_IDS);

  return (
    <header className="sticky top-0 z-10 border-b border-border bg-bg/90">
      <nav
        aria-label="Primary"
        className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-3 lg:px-8"
      >
        <a href="/#content" className="min-h-11 rounded-full px-2 py-3 font-mono text-sm font-medium">
          {site.name}
        </a>
        <ul className="hidden flex-wrap items-center gap-1 md:flex sm:gap-2">
          {site.nav.map((item) => {
            const active = activeHash === item.href;

            return (
              <li key={item.href}>
                <a
                  href={`/${item.href}`}
                  aria-current={active ? "location" : undefined}
                  className={`inline-flex min-h-11 items-center rounded-full px-3 py-2 text-sm transition-colors duration-200 hover:bg-surface-muted ${
                    active ? "text-accent" : "text-text-secondary hover:text-text"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
        <MobileMenu
          links={site.nav}
          socials={site.socials}
          name={site.name}
          activeHash={activeHash}
        />
      </nav>
    </header>
  );
}
