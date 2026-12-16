import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Tag } from "@/components/ui/Tag";
import { content } from "@/data/content";
import { certificationGroups } from "@/data/certifications";

export function Certifications() {
  return (
    <Section {...content.sections.certifications} id="certifications">
      <div className="grid grid-cols-1 gap-6">
        {certificationGroups.map((group) => (
          <Reveal key={group.issuer} index={0}>
            <Card className="p-8">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{group.issuer}</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item}>
                    <Tag>{item}</Tag>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
