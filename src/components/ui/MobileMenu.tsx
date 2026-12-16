"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { SocialIcon } from "@/components/ui/SocialIcon";
import type { NavItem, SocialLink } from "@/data/site";

type MobileMenuProps = {
  links: NavItem[];
  socials: SocialLink[];
  name: string;
};

function getHash(): string {
  if (typeof window === "undefined") return "";
  return window.location.hash;
}

export function MobileMenu({ links, socials, name }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const [activeHash, setActiveHash] = useState<string>("");
  const panelId = useId();
  const titleId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  const close = useCallback(() => {
    setOpen(false);
  }, []);

  useEffect(() => {
    setActiveHash(getHash() || "#about");
    const onHashChange = () => setActiveHash(getHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    const sectionIds = links
      .map((link) => link.href)
      .filter((href) => href.startsWith("#"))
      .map((href) => href.slice(1));

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el instanceof HTMLElement);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActiveHash(`#${visible.target.id}`);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [links]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const panel = panelRef.current;
    const focusables = panel?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    focusables?.[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }

      if (event.key !== "Tab" || !focusables || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    const media = window.matchMedia("(min-width: 768px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) close();
    };
    media.addEventListener("change", onChange);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      media.removeEventListener("change", onChange);
    };
  }, [open, close]);

  useEffect(() => {
    if (wasOpenRef.current && !open) {
      buttonRef.current?.focus();
    }
    wasOpenRef.current = open;
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-border bg-surface text-text transition-colors duration-200 hover:bg-surface-muted"
      >
        <span aria-hidden="true" className="relative h-4 w-5">
          <span
            className={`absolute left-0 top-0 h-0.5 w-5 rounded-full bg-current transition duration-200 motion-reduce:transition-none ${
              open ? "translate-y-[7px] rotate-45" : ""
            }`}
          />
          <span
            className={`absolute left-0 top-[7px] h-0.5 w-5 rounded-full bg-current transition duration-200 motion-reduce:transition-none ${
              open ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`absolute left-0 top-[14px] h-0.5 w-5 rounded-full bg-current transition duration-200 motion-reduce:transition-none ${
              open ? "translate-y-[-7px] -rotate-45" : ""
            }`}
          />
        </span>
      </button>

      <div className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
        <button
          type="button"
          aria-label="Close menu"
          tabIndex={open ? 0 : -1}
          onClick={close}
          className={`absolute inset-0 bg-text/20 transition-opacity duration-300 motion-reduce:transition-none ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          ref={panelRef}
          id={panelId}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className={`absolute inset-y-0 right-0 flex w-[min(20rem,calc(100vw-2rem))] flex-col border-l border-border bg-bg px-6 pb-8 pt-5 shadow-card transition-transform duration-300 motion-reduce:transition-none ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between gap-4">
            <p id={titleId} className="font-mono text-sm font-medium text-text">
              {name}
            </p>
            <button
              type="button"
              aria-label="Close menu"
              onClick={close}
              tabIndex={open ? 0 : -1}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-border bg-surface text-text transition-colors duration-200 hover:bg-surface-muted"
            >
              <span aria-hidden="true" className="text-lg leading-none">
                ×
              </span>
            </button>
          </div>

          <nav aria-label="Mobile" className="mt-10">
            <ul className="flex flex-col gap-2">
              {links.map((link) => {
                const active = activeHash === link.href;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={close}
                      tabIndex={open ? 0 : -1}
                      aria-current={active ? "location" : undefined}
                      className={`flex min-h-11 items-center rounded-2xl px-4 py-3 text-lg transition-colors duration-200 ${
                        active
                          ? "bg-accent-soft text-accent"
                          : "text-text-secondary hover:bg-surface-muted hover:text-text"
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-auto border-t border-border pt-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-text-secondary">Links</p>
            <ul className="mt-4 flex items-center gap-3">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="me noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    tabIndex={open ? 0 : -1}
                    onClick={close}
                    className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-border bg-surface text-text-secondary transition-colors duration-200 hover:bg-surface-muted hover:text-text"
                  >
                    <SocialIcon label={social.label} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
