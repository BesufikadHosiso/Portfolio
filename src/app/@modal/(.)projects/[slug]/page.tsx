import { notFound } from "next/navigation";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { getAdjacentProjects, getProjectBySlug } from "@/data/projects";

type ProjectModalPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function InterceptedProjectPage({ params }: ProjectModalPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { previous, next } = getAdjacentProjects(project.slug);

  return <ProjectModal project={project} previousProject={previous} nextProject={next} />;
}
