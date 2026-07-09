"use client"

import { useRef, useLayoutEffect } from "react"
import { type WebProject } from "../../lib/data"
import { useLanguage } from "../../lib/LanguageContext"
import { WebProjectCard } from "./web-project-card"
import { WebProjectsClientAnimator } from "./web-projects-animator"

export function WebProjectsClient({ initialProjects }: { initialProjects: WebProject[] }) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const headerWordsRef = useRef<HTMLHeadingElement>(null)
  const { t, lang } = useLanguage()

  // Header scroll animation — word by word
  useLayoutEffect(() => {
    if (!sectionRef.current || !headerRef.current || !headerWordsRef.current) return
    const ctx = WebProjectsClientAnimator.animateHeader(
      sectionRef.current,
      headerRef.current,
      headerWordsRef.current
    )
    return () => ctx.revert()
  }, [])

  const titleWords = t.projects.title.split(" ").filter(Boolean)

  return (
    <section id="web-projects" className="relative py-16 px-6 lg:px-16 overflow-hidden">
      <div className="crosshair top-4 left-6">+</div>
      <div className="crosshair top-4 right-6">+</div>

      <div ref={sectionRef} className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 w-full grid grid-cols-1 lg:grid-cols-[140px_1fr] gap-6 lg:gap-16">
        {/* Section Index */}
        <div>
          <div className="section-index text-[var(--signal)] font-semibold mb-2">04 — WEB ARCHITECTURE</div>
          <div className="text-[10px] font-mono text-[var(--steel)] leading-tight border-l border-[var(--grid-line)] pl-2">
            SHEET: 05/06<br />
            MODE: LIVE DEPLOY
          </div>
        </div>

        {/* Content Column */}
        <div className="space-y-12 sm:space-y-16">
          {/* Header Section */}
          <div ref={headerRef}>
            <div className="leader-line mb-2 sm:mb-3">[REF-05: FULLSTACK SYSTEM IMPLEMENTATIONS]</div>
            <h2
              ref={headerWordsRef}
              className="text-3xl sm:text-5xl lg:text-6xl font-mono font-bold text-[var(--paper-ink)] tracking-tight leading-tight"
              style={{ perspective: "600px" }}
            >
              <span className="text-balance">
                {titleWords.map((word, i) => (
                  <span key={i} className="word-reveal inline-block mr-[0.3em] group-hover:text-[var(--signal)] transition-colors">
                    {word}
                  </span>
                ))}
              </span>
            </h2>
          </div>

          {/* Grid Layout - 2-Column Wide CAD Panels (Photos reserved for detail page) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {initialProjects.map((project, index) => (
              <WebProjectCard key={project.id} project={project} index={index} lang={lang} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
