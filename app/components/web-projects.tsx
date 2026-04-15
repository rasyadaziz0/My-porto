import { getPublishedProjects } from "../lib/supabase/projects"
import { WebProjectsClient } from "./web-projects-client"

export async function WebProjects() {
  const projects = await getPublishedProjects()
  
  return <WebProjectsClient initialProjects={projects} />
}
