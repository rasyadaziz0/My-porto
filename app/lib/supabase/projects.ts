import { createSupabaseServerClient } from "./server"
import { WebProject } from "../data"

function mapProject(project: any): WebProject {
  return {
    id: project.id,
    title_en: project.title_en ?? "",
    title_id: project.title_id ?? "",
    description_en: project.description_en ?? "",
    description_id: project.description_id ?? "",
    techStack: Array.isArray(project.tech_stack) ? project.tech_stack : [],
    link: project.live_url || undefined,
    github: project.github_url || undefined,
    image_url: project.image_urls && project.image_urls.length > 0
      ? project.image_urls.map((url: any) => typeof url === 'string' ? url.replaceAll('pub-2fa6104a7043416d9673099b64c418d6.r2.dev', 'cdn.rasyadazizan.site') : url)
      : project.image_url 
        ? (typeof project.image_url === 'string' 
          ? project.image_url.replaceAll('pub-2fa6104a7043416d9673099b64c418d6.r2.dev', 'cdn.rasyadazizan.site')
          : Array.isArray(project.image_url)
            ? project.image_url.map((url: any) => typeof url === 'string' ? url.replaceAll('pub-2fa6104a7043416d9673099b64c418d6.r2.dev', 'cdn.rasyadazizan.site') : url)
            : project.image_url)
        : undefined,
    slug: project.slug || undefined,
  }
}

export async function getPublishedProjects(): Promise<WebProject[]> {
  const supabase = createSupabaseServerClient()

  if (!supabase) {
    console.warn("Supabase client not initialized. Check your environment variables.")
    return []
  }

  const { data, error } = await supabase
    .from("projects")
    .select(
      "id, title_en, title_id, slug, description_en, description_id, image_url, image_urls, live_url, github_url, tech_stack, is_published, created_at"
    )
    .eq("is_published", true)
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching projects:", error)
    return []
  }

  return (data || []).map(mapProject)
}

export async function getPublishedProjectBySlug(
  slug: string
): Promise<WebProject | null> {
  const supabase = createSupabaseServerClient()

  if (!supabase) {
    console.warn("Supabase client not initialized. Check your environment variables.")
    return null
  }

  const { data, error } = await supabase
    .from("projects")
    .select(
      "id, title_en, title_id, slug, description_en, description_id, image_url, image_urls, live_url, github_url, tech_stack, is_published, created_at"
    )
    .eq("is_published", true)
    .eq("slug", slug)
    .maybeSingle()

  if (error) {
    console.error(`Error fetching project by slug (${slug}):`, error)
    return null
  }

  if (!data) {
    return null
  }

  return mapProject(data)
}
