import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Tag } from "@/components/ui/Tag";
import { content } from "@/data/content";
import { skillGroups } from "@/data/skills";

export function Skills() {
  return (
    <Section {...content.sections.skills} id="skills">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
        {skillGroups.map((group, index) => (
          <Reveal key={group.label} index={index % 2}>
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              {group.label}
            </h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item}>
                  <Tag>{item}</Tag>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
