import { Button } from "@/components/ui/Button";
import { PortfolioImage } from "@/components/ui/PortfolioImage";
import { Reveal } from "@/components/ui/Reveal";
import { content } from "@/data/content";
import { portrait } from "@/data/photos";
import { site } from "@/data/site";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="overflow-clip">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-16 px-6 pb-24 pt-20 sm:pt-28 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-20 lg:px-8 lg:pb-32">
        <div>
          <Reveal variant="entry" index={0}>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{site.role}</p>
          </Reveal>
          <Reveal variant="entry" index={1}>
            <h1
              id="content"
              tabIndex={-1}
              className="mt-6 max-w-3xl text-balance text-5xl font-medium leading-[1.05] tracking-[-0.04em] sm:text-6xl lg:text-7xl"
            >
              {site.headline}
            </h1>
          </Reveal>
          <Reveal variant="entry" index={2}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-text-secondary">{site.intro}</p>
          </Reveal>
          <Reveal variant="entry" index={3}>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href="#projects">{content.actions.viewWork}</Button>
              <Button href="#contact" variant="secondary">
                {content.actions.getInTouch}
              </Button>
            </div>
          </Reveal>
        </div>
        <Reveal variant="entry" index={4} className="mx-auto w-full max-w-sm">
          <PortfolioImage image={portrait} initials={site.initials} />
        </Reveal>
      </div>
    </section>
  );
}
