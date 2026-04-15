import { createSupabaseServerClient } from "./server"
import { WebProject } from "../data"

export async function getPublishedProjects(): Promise<WebProject[]> {
  const supabase = createSupabaseServerClient()

  if (!supabase) {
    console.warn("Supabase client not initialized. Check your environment variables.")
    return []
  }

  const { data, error } = await supabase
    .from("projects")
    .select(
      "id, title, slug, description, image_url, live_url, github_url, tech_stack, is_published, created_at"
    )
    .eq("is_published", true)
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching projects:", error)
    return []
  }

  return (data || []).map((project: any) => ({
    id: project.id,
    title: project.title,
    description: project.description,
    techStack: Array.isArray(project.tech_stack) ? project.tech_stack : [],
    link: project.live_url || undefined,
    github: project.github_url || undefined,
    image_url: project.image_url || undefined,
    slug: project.slug || undefined,
  }))
}
