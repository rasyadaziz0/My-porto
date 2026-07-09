"use client"

import { useRef, useLayoutEffect } from "react"
import Link from "next/link"
import { ArrowUpRight, Code } from "lucide-react"
import type { WebProject } from "../../lib/data"
import { WebProjectsConfig } from "./web-projects-config"
import { WebProjectCardAnimator } from "./web-projects-animator"

export function WebProjectCard({ project, index, lang }: { project: WebProject; index: number; lang: "id" | "en" }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const iconRef = useRef<HTMLDivElement>(null)
  const projectTitle = lang === "en" ? project.title_en : project.title_id
  const projectDescription = lang === "en" ? project.description_en : project.description_id
  
  const accents = WebProjectsConfig.accents;
  const accentColor = accents[index % accents.length];

  // Scroll-triggered animation — staggered grid entrance
  useLayoutEffect(() => {
    if (!cardRef.current) return
    const mm = WebProjectCardAnimator.animateEntrance(cardRef.current, index)
    return () => mm.revert()
  }, [index])

  // Magnetic hover effect
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || !contentRef.current || !iconRef.current) return
    WebProjectCardAnimator.handleMouseMove(e, cardRef.current, contentRef.current, iconRef.current)
  }

  const handleMouseLeave = () => {
    if (!cardRef.current || !contentRef.current || !iconRef.current) return
    WebProjectCardAnimator.handleMouseLeave(cardRef.current, contentRef.current, iconRef.current)
  }

  const handleMouseEnter = () => {
    if (!cardRef.current) return
    WebProjectCardAnimator.handleMouseEnter(cardRef.current)
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      className={`
        group relative blueprint-panel-interactive rounded p-6 sm:p-8 flex flex-col justify-between
        cursor-pointer col-span-1 border border-[var(--grid-line)] ${WebProjectsConfig.borderHover[accentColor]} shadow-lg transition-all duration-300
      `}
      style={{ transformStyle: "preserve-3d" }}
    >
      <div className="hidden sm:block crosshair top-2 right-2">+</div>
      <div className="hidden sm:block crosshair bottom-2 left-2">+</div>

      {/* Content */}
      <div ref={contentRef} className="relative z-10 h-full flex flex-col justify-between" style={{ transform: "translateZ(20px)" }}>
        <div>
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-3.5">
              <div
                ref={iconRef}
                className={`
                  w-12 h-12 rounded flex items-center justify-center text-xl
                  bg-gradient-to-br ${WebProjectsConfig.iconBg[accentColor]}
                  border border-[var(--grid-line)] group-hover:border-[var(--signal)]
                  transition-all duration-300 shadow-md
                `}
              >
                <span className="text-[var(--paper-ink)]">{WebProjectsConfig.getIcon(index)}</span>
              </div>
              <div>
                <span className="dimension-tag bg-[var(--blueprint)] px-2">SYS-ID: #{project.id || index + 101}</span>
                <div className="text-[10px] font-mono text-[var(--steel)] mt-0.5">
                  MODE: FULLSTACK SYSTEM
                </div>
              </div>
            </div>

            {/* Link Icons */}
            <div className="flex gap-2">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${projectTitle || "project"} source code`}
                  className="w-10 h-10 rounded border border-[var(--grid-line)] bg-[var(--blueprint)] flex items-center justify-center
                           text-[var(--steel)] hover:text-[var(--signal)] hover:border-[var(--signal)]
                           transition-all duration-300 shadow-sm"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Code className="w-4 h-4 transition-transform duration-300 hover:scale-110" />
                </a>
              )}
              {project.slug ? (
                <Link
                  href={`/projects/${project.slug}`}
                  aria-label={`View ${projectTitle || "project"} detail page`}
                  className="w-10 h-10 rounded border border-[var(--grid-line)] bg-[var(--blueprint)] flex items-center justify-center
                           text-[var(--steel)] hover:text-[var(--signal)] hover:border-[var(--signal)]
                           transition-all duration-300 shadow-sm"
                  onClick={(e) => e.stopPropagation()}
                >
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 hover:rotate-45" />
                </Link>
              ) : (
                <div
                  className="w-10 h-10 rounded border border-[var(--grid-line)] bg-[var(--blueprint)] flex items-center justify-center
                          text-[var(--steel)] group-hover:text-[var(--signal)] group-hover:border-[var(--signal)]
                          transition-all duration-300 shadow-sm"
                >
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45" />
                </div>
              )}
            </div>
          </div>

          {/* Title */}
          <div className="mb-3">
            <h3 className="text-xl sm:text-2xl font-bold font-mono text-[var(--paper-ink)] mb-1 tracking-tight group-hover:text-[var(--signal)] transition-colors">
              {projectTitle}
            </h3>
          </div>

          {/* Description */}
          <p className="font-sans text-[15px] sm:text-base text-[var(--paper-ink)] leading-relaxed sm:leading-7 line-clamp-4 font-normal">
            {projectDescription}
          </p>
        </div>

        {/* Blueprint footnote citations for tech stack */}
        <div className="mt-6 border-t border-[var(--grid-line)] pt-3 footnote-list flex flex-wrap gap-x-2.5 gap-y-1.5">
          {project.techStack.map((tech, i) => (
            <span key={i} className="text-xs font-mono text-[var(--paper-ink)] flex items-center bg-[var(--blueprint)]/80 px-2 py-0.5 rounded border border-[var(--grid-line)]/50">
              <span className="marker font-semibold text-[var(--signal)] mr-1 font-mono">[{i + 1}]</span>
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom signal line */}
      <div
        className="absolute bottom-0 left-6 right-6 h-[2px] rounded-none bg-[var(--signal)] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
      />
    </div>
  )
}
