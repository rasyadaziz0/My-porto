import { notFound } from "next/navigation"
import { ProjectDetailClient } from "@/app/components/project-detail-client"
import { getPublishedProjectBySlug } from "@/app/lib/supabase/projects"

interface ProjectDetailPageProps {
  params: Promise<{
    slug: string
  }>
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { slug } = await params
  const project = await getPublishedProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  return <ProjectDetailClient project={project} />
}
