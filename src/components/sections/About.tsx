import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { content } from "@/data/content";
import { site } from "@/data/site";

export function About() {
  return (
    <Section {...content.sections.about} id="about">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-16">
        {site.about.map((paragraph, index) => (
          <Reveal key={paragraph} index={index} className="h-full">
            <p className="text-lg leading-relaxed text-text-secondary">{paragraph}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
