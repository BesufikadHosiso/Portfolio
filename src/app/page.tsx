import { About } from "@/components/sections/About";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { JsonLd } from "@/components/seo/JsonLd";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { site, siteUrl } from "@/data/site";

export default function Home() {
  const personId = `${siteUrl}/#person`;
  const websiteId = `${siteUrl}/#website`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": websiteId,
      name: site.name,
      url: siteUrl,
      description: site.description,
      inLanguage: "en",
      publisher: { "@id": personId },
    },
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": personId,
      name: site.name,
      jobTitle: site.role,
      url: siteUrl,
      image: `${siteUrl}/assets/portrait.jpg`,
      email: `mailto:${site.email}`,
      homeLocation: {
        "@type": "Place",
        name: site.location,
      },
      sameAs: site.socials.map((social) => social.href),
      knowsAbout: skillGroups.flatMap((group) => group.items),
    },
    {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profile`,
      url: siteUrl,
      name: site.title,
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": personId },
      about: { "@id": personId },
    },
  ];

  return (
    <main>
      <JsonLd data={jsonLd} />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Certifications />
      <Contact />
    </main>
  );
}
