import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetail } from "@/components/project/ProjectDetail";
import { getAdjacentProjects, getProjectBySlug, projects } from "@/data/projects";
import { site } from "@/data/site";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const title = project.title;
  const description = project.oneLineSummary;
  const image = project.media.find((item) => item.type === "image")?.src ?? project.media[0]?.poster;

  return {
    title,
    description,
    openGraph: {
      title: `${project.title} | ${site.name}`,
      description,
      type: "article",
      images: image ? [{ url: image, alt: project.media[0]?.alt ?? project.title }] : undefined,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { previous, next } = getAdjacentProjects(project.slug);

  return (
    <main className="mx-auto w-full max-w-6xl px-6 pb-24 pt-16 sm:pt-20 lg:px-8 lg:pb-32">
      <ProjectDetail project={project} previousProject={previous} nextProject={next} />
    </main>
  );
}
