import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  children: ReactNode;
};

export function Section({ id, eyebrow, title, description, children }: SectionProps) {
  const titleId = `${id}-title`;

  return (
    <section id={id} aria-labelledby={titleId} className="scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto w-full max-w-6xl px-6 lg:px-8">
        <header className="max-w-3xl">
          <Reveal index={0}>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
            <h2
              id={titleId}
              className="mt-4 text-balance text-4xl font-medium tracking-tight sm:text-5xl"
            >
              {title}
            </h2>
          </Reveal>
          {description ? (
            <Reveal index={1}>
              <p className="mt-5 text-lg leading-relaxed text-text-secondary">{description}</p>
            </Reveal>
          ) : null}
        </header>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
