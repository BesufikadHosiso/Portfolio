import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { content } from "@/data/content";
import { site } from "@/data/site";

export function Contact() {
  return (
    <Section {...content.sections.contact} id="contact">
      <Reveal index={0}>
        <div className="flex flex-col items-start gap-6 rounded-3xl bg-surface-muted p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-text-secondary">
              {content.contact.emailLabel}
            </p>
            <p className="mt-3 text-lg leading-relaxed text-text-secondary">{content.contact.note}</p>
          </div>
          <Button href={`mailto:${site.email}`}>{content.actions.startConversation}</Button>
        </div>
      </Reveal>
    </Section>
  );
}
