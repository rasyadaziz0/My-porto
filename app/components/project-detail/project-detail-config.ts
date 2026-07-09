import type { WebProject } from "../../lib/data"

export interface ProjectLabels {
  backHome: string
  github: string
  githubMissing: string
  visitWebsite: string
  websiteMissing: string
  imageMissing: string
}

export class ProjectDetailConfig {
  public static getLabels(lang: string): ProjectLabels {
    return {
      backHome: lang === "en" ? "Back to Home" : "Back ke Halaman Awal",
      github: "Github",
      githubMissing: lang === "en" ? "Github not available yet" : "Github belum tersedia",
      visitWebsite: lang === "en" ? "Visit Website" : "Kunjungi Website",
      websiteMissing: lang === "en" ? "Website not available yet" : "Website belum tersedia",
      imageMissing: lang === "en" ? "Project image is not available yet" : "Foto project belum tersedia",
    }
  }

  public static getLocalizedTitle(project: WebProject, lang: string): string {
    if (lang === "en") {
      return project.title_en || project.title_id || "Untitled Project"
    }
    return project.title_id || project.title_en || "Project Tanpa Judul"
  }

  public static getLocalizedDescription(project: WebProject, lang: string): string {
    if (lang === "en") {
      return project.description_en || project.description_id || ""
    }
    return project.description_id || project.description_en || ""
  }

  public static parseImages(imageUrl?: string | string[]): string[] {
    if (!imageUrl) return []
    if (Array.isArray(imageUrl)) {
      return imageUrl
    }
    if (typeof imageUrl === "string") {
      const trimmed = imageUrl.trim()
      if (trimmed.startsWith("[")) {
        try {
          return JSON.parse(trimmed)
        } catch {
          return [imageUrl]
        }
      } else if (trimmed.includes(",")) {
        return trimmed.split(",").map((url) => url.trim())
      } else {
        return [imageUrl]
      }
    }
    return []
  }
}
