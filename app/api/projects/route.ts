import { NextResponse } from "next/server"
import { getPublishedProjects } from "@/app/lib/supabase/projects"

export async function GET() {
  try {
    const projects = await getPublishedProjects()
    return NextResponse.json(projects)
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch projects from Supabase." },
      { status: 500 }
    )
  }
}
