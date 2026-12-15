"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const REVEAL_SELECTOR = '[data-reveal="scroll"]';
const VISIBLE_CLASS = "is-visible";

function revealImmediately(element: HTMLElement) {
  element.classList.add(VISIBLE_CLASS);
  element.dataset.revealDone = "true";
  element.style.willChange = "";
}

export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR));
    if (elements.length === 0) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      elements.forEach(revealImmediately);
      return;
    }

    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
    const pending: HTMLElement[] = [];

    for (const element of elements) {
      if (element.dataset.revealDone === "true" || element.classList.contains(VISIBLE_CLASS)) {
        continue;
      }

      const rect = element.getBoundingClientRect();
      const alreadyPast = rect.bottom <= 0;
      const alreadyVisible = rect.top < viewportHeight * 0.92 && rect.bottom > 0;
      if (alreadyPast || alreadyVisible) {
        revealImmediately(element);
      } else {
        pending.push(element);
      }
    }

    if (pending.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const element = entry.target as HTMLElement;
          element.classList.add(VISIBLE_CLASS);
          element.dataset.revealDone = "true";
          element.style.willChange = "transform, opacity";

          const cleanup = () => {
            element.style.willChange = "";
            element.removeEventListener("transitionend", cleanup);
          };
          element.addEventListener("transitionend", cleanup);
          window.setTimeout(cleanup, 900);
          observer.unobserve(element);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    pending.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
