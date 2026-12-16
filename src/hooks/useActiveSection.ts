"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const PROJECT_HASH_PREFIX = "#project-";

export function useActiveSection(sectionIds: readonly string[]): string | null {
  const pathname = usePathname();
  const [activeHash, setActiveHash] = useState<string | null>(null);

  useEffect(() => {
    if (pathname !== "/") {
      setActiveHash(null);
      return;
    }

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section instanceof HTMLElement);

    if (sections.length === 0) {
      setActiveHash(null);
      return;
    }

    let frame = 0;
    let urlTimer = 0;
    let latestHash: string | null = null;

    const getActivationLine = () => {
      const header = document.querySelector("body > header");
      const height = header instanceof HTMLElement ? header.getBoundingClientRect().height : 0;
      // Sections use scroll-mt-24 (96px), so the activation line must sit at or
      // just below that point for anchor navigation to mark the section active.
      return Math.max(96, height + 12) + 2;
    };

    const syncUrl = () => {
      // Never overwrite the project modal hash while it is open.
      if (window.location.hash.startsWith(PROJECT_HASH_PREFIX)) return;

      const currentHash = window.location.hash || null;
      if (currentHash === latestHash) return;

      const nextUrl = `${window.location.pathname}${window.location.search}${latestHash ?? ""}`;
      window.history.replaceState(window.history.state, "", nextUrl);
    };

    const update = () => {
      frame = 0;

      const offset = getActivationLine();
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

      let nextHash: string | null = null;

      if (atBottom) {
        nextHash = `#${sections[sections.length - 1].id}`;
      } else {
        for (const section of sections) {
          if (section.getBoundingClientRect().top > offset) break;
          nextHash = `#${section.id}`;
        }
      }

      latestHash = nextHash;
      setActiveHash(nextHash);

      // Debounce the URL update so it cannot cancel an in-progress smooth scroll
      // to a nav link. The active nav state itself still updates every frame.
      window.clearTimeout(urlTimer);
      urlTimer = window.setTimeout(syncUrl, 180);
    };

    const requestUpdate = () => {
      if (frame !== 0) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      if (frame !== 0) window.cancelAnimationFrame(frame);
      window.clearTimeout(urlTimer);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, [pathname, sectionIds]);

  return activeHash;
}
