"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { content } from "@/data/content";
import type { ProjectMedia } from "@/data/projects";

type ProjectGalleryProps = {
  title: string;
  media: ProjectMedia[];
};

export function ProjectGallery({ title, media }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = media[activeIndex];

  if (!active) {
    return (
      <div className="rounded-3xl border border-border bg-surface-muted p-8 sm:p-10">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{content.project.mediaLabel}</p>
        <h3 className="mt-4 text-2xl font-medium tracking-tight text-text">{content.project.emptyMediaTitle}</h3>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-text-secondary">
          {content.project.emptyMediaDescription}
        </p>
        <div className="mt-8 flex aspect-[16/9] items-center justify-center rounded-2xl border border-border bg-accent-soft/60 px-6 text-center">
          <div>
            <p className="text-xl font-medium tracking-tight text-text">{title}</p>
            <p className="mt-2 text-sm text-text-secondary">Add images or a video in <span className="font-mono">public/assets/projects/</span></p>
          </div>
        </div>
      </div>
    );
  }

  const select = (index: number) => {
    const total = media.length;
    setActiveIndex((index + total) % total);
  };

  useEffect(() => {
    if (media.length < 2) return;
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT", "VIDEO"].includes(target.tagName))) {
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActiveIndex((value) => (value - 1 + media.length) % media.length);
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setActiveIndex((value) => (value + 1) % media.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [media.length]);

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-3xl border border-border bg-surface">
        <div className="relative aspect-[16/10] bg-surface-muted">
          {active.type === "image" ? (
            <Image
              src={active.src}
              alt={active.alt}
              fill
              priority={activeIndex === 0}
              sizes="(max-width: 1024px) 100vw, 960px"
              className="object-cover"
            />
          ) : (
            <video
              key={active.src}
              controls
              playsInline
              preload="metadata"
              poster={active.poster}
              className="h-full w-full object-cover"
              aria-label={active.alt}
              suppressHydrationWarning
            >
              <source src={active.src} />
            </video>
          )}
        </div>
      </div>

      {media.length > 1 ? (
        <div className="flex items-center justify-between gap-4">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-text-secondary">
            {activeIndex + 1} / {media.length}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => select(activeIndex - 1)}
              aria-label="Previous media"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-border bg-surface text-text transition-colors duration-200 hover:bg-surface-muted"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => select(activeIndex + 1)}
              aria-label="Next media"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-border bg-surface text-text transition-colors duration-200 hover:bg-surface-muted"
            >
              →
            </button>
          </div>
        </div>
      ) : null}

      {media.length > 1 ? (
        <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5">
          {media.map((item, index) => {
            const selected = index === activeIndex;
            return (
              <li key={`${item.src}-${index}`}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show media ${index + 1}: ${item.alt}`}
                  aria-pressed={selected}
                  className={`relative block aspect-[4/3] w-full overflow-hidden rounded-2xl border transition duration-200 ${
                    selected ? "border-accent ring-2 ring-accent/20" : "border-border hover:border-accent/40"
                  }`}
                >
                  {item.type === "image" ? (
                    <Image
                      src={item.src}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 30vw, 140px"
                      className="object-cover"
                    />
                  ) : item.poster ? (
                    <Image
                      src={item.poster}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 30vw, 140px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-accent-soft font-mono text-xs text-text-secondary">
                      Video
                    </div>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
