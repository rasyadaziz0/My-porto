"use client"

import { ArrowLeft } from "lucide-react"
import type { WebProject } from "../lib/data"
import { useLanguage } from "../lib/LanguageContext"
import { ActionButton } from "./shared/action-button"
import { ProjectDetailConfig } from "./project-detail/project-detail-config"
import { ProjectDetailGallery } from "./project-detail/project-detail-gallery"
import { ProjectDetailOverview } from "./project-detail/project-detail-overview"
import { Footer } from "./footer"
import { SectionDivider } from "./shared/section-divider"

interface ProjectDetailClientProps {
  project: WebProject
}

export function ProjectDetailClient({ project }: ProjectDetailClientProps) {
  const { lang } = useLanguage()

  const projectTitle = ProjectDetailConfig.getLocalizedTitle(project, lang)
  const projectDescription = ProjectDetailConfig.getLocalizedDescription(project, lang)
  const images = ProjectDetailConfig.parseImages(project.image_url)
  const labels = ProjectDetailConfig.getLabels(lang)

  return (
    <main className="relative min-h-screen overflow-hidden bg-[var(--blueprint)] text-[var(--paper-ink)] font-mono">
      <div className="px-6 lg:px-16 py-16 relative">
        <div className="crosshair top-4 left-6 sm:left-12">+</div>
        <div className="crosshair top-4 right-6 sm:right-12">+</div>
        <div className="crosshair bottom-4 left-6 sm:left-12">+</div>
        <div className="crosshair bottom-4 right-6 sm:right-12">+</div>

        <div className="relative mx-auto w-full max-w-7xl">
          {/* Top bar */}
          <div className="mb-8 flex items-center justify-between border-b border-[var(--grid-line)] pb-4">
            <ActionButton
              href="/#web-projects"
              variant="glass"
              asLink
              icon={<ArrowLeft className="h-4 w-4" />}
              className="px-4 py-2 font-mono text-xs sm:text-sm tracking-wider uppercase text-[var(--steel)] border border-[var(--grid-line)] rounded hover:border-[var(--signal)] hover:text-[var(--paper-ink)] transition-all duration-300"
            >
              {labels.backHome}
            </ActionButton>
            <div className="text-right font-mono text-xs text-[var(--steel)]">
              <span>SHEET: DETAIL SPEC // </span>
              <span className="text-[var(--signal)]">SYS-ID: #{project.slug || project.id}</span>
            </div>
          </div>

          {/* Title Block Kop */}
          <div className="mb-10 cad-element">
            <div className="leader-line mb-2 sm:mb-3">[REF-DETAIL: FULLSTACK SYSTEM ARCHITECTURE]</div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-mono font-bold text-[var(--paper-ink)] tracking-tight leading-tight">
              {projectTitle} <span className="font-normal text-[var(--signal)]">// DETAIL SPECIFICATION</span>
            </h1>
          </div>

          {/* 2-Column Detail Layout: Left Gallery / Right Overview */}
          <div className="grid items-start gap-8 lg:gap-12 lg:grid-cols-[1.3fr_1fr]">
            <ProjectDetailGallery
              images={images}
              projectTitle={projectTitle}
              imageMissingLabel={labels.imageMissing}
            />
            <ProjectDetailOverview
              project={project}
              projectDescription={projectDescription}
              labels={labels}
            />
          </div>
        </div>
      </div>

      <SectionDivider variant="glow" />
      <Footer />
    </main>
  )
}
