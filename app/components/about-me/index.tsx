"use client"

import { useRef, useLayoutEffect, useEffect, useState } from "react"
import { useLanguage } from "../../lib/LanguageContext"
import { AboutMeConfig } from "./about-me-config"
import { AboutMeAnimator } from "./about-me-animator"

export function AboutMe() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const headerWordsRef = useRef<HTMLHeadingElement>(null)
  const bioRef = useRef<HTMLDivElement>(null)
  const skillsRef = useRef<HTMLDivElement>(null)
  const swotRefs = useRef<(HTMLDivElement | null)[]>([])
  const swotItemRefs = useRef<(HTMLLIElement | null)[][]>([])

  const [mounted, setMounted] = useState(false)
  const { t } = useLanguage()

  useEffect(() => {
    setMounted(true)
  }, [])

  /* ════ All scroll animations (encapsulated in AboutMeAnimator) ════ */
  useLayoutEffect(() => {
    if (!mounted) return

    const animator = new AboutMeAnimator({
      section: sectionRef.current,
      header: headerRef.current,
      headerWords: headerWordsRef.current,
      bio: bioRef.current,
      skills: skillsRef.current,
      swotCards: swotRefs.current,
      swotItems: swotItemRefs.current,
    })

    animator.init()

    return () => animator.revert()
  }, [mounted])

  /* ════ SWOT entries ════ */
  const swotEntries = [
    { key: "strengths" as const, label: t.about.strengthsLabel, items: t.cvData.swot.strengths },
    {
      key: "opportunities" as const,
      label: t.about.opportunitiesLabel,
      items: t.cvData.swot.opportunities,
    },
  ]

  // Build word-reveal elements for the title
  const titleWords = `${t.about.title} `.split(" ").filter(Boolean)
  const highlightWords = t.about.titleHighlight.split(" ").filter(Boolean)

  return (
    <section id="about-me" className="relative py-16 px-6 lg:px-16 overflow-hidden">
      <div className="crosshair top-4 left-6">+</div>
      <div className="crosshair top-4 right-6">+</div>

      <div ref={sectionRef} className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 w-full grid grid-cols-1 lg:grid-cols-[140px_1fr] gap-6 lg:gap-16">
        {/* Section index column */}
        <div>
          <div className="section-index text-[var(--signal)] font-semibold mb-2">01 — BACKGROUND</div>
          <div className="text-[10px] font-mono text-[var(--steel)] leading-tight border-l border-[var(--grid-line)] pl-2">
            SHEET: 02/06<br />
            REV: BP.A
          </div>
        </div>

        {/* Content column */}
        <div className="space-y-12">
          {/* ════ Header ════ */}
          <div ref={headerRef}>
            <div className="leader-line mb-3">[REF-02: BIO &amp; SPECIFICATIONS]</div>
            <h2
              ref={headerWordsRef}
              className="font-mono font-bold text-3xl sm:text-4xl lg:text-5xl text-[var(--paper-ink)] tracking-tight leading-tight"
            >
              {t.about.title} <span className="font-normal text-[var(--signal)]">// {t.about.titleHighlight}</span>
            </h2>
          </div>

          {/* ════ Bio ════ */}
          <div ref={bioRef} className="relative">
            <div className="dimension-tag mb-2 bg-[var(--blueprint)] px-2">TECHNICAL SUMMARY</div>
            <div className="blueprint-panel p-5 sm:p-8 space-y-4 sm:space-y-5 rounded-lg relative">
              <div className="hidden sm:block crosshair top-2 right-2">+</div>
              <div className="hidden sm:block crosshair bottom-2 left-2">+</div>
              {t.cvData.about.map((paragraph: string, idx: number) => (
                <p
                  key={idx}
                  className="font-sans text-[15px] sm:text-lg text-[var(--paper-ink)] leading-relaxed sm:leading-8 font-normal"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* ════ SWOT Analysis / Core Competencies ════ */}
          <div>
            <div className="flex items-center justify-between mb-4 border-b border-[var(--grid-line)] pb-2">
              <div className="leader-line">[ANALYSIS: CORE COMPETENCY VECTORS]</div>
              <span className="dimension-tag">VERIFIED</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {swotEntries.map((entry, idx) => {
                const config = AboutMeConfig.swotConfig[entry.key]
                if (!swotItemRefs.current[idx]) {
                  swotItemRefs.current[idx] = []
                }
                return (
                  <div
                    key={entry.key}
                    ref={(el) => {
                      swotRefs.current[idx] = el
                    }}
                    className={`blueprint-panel-interactive rounded-lg p-5 sm:p-6 relative ${config.borderHover}`}
                  >
                    <div className="hidden sm:block crosshair top-2 right-2">+</div>
                    {/* Card header */}
                    <div className="flex items-center gap-2.5 mb-4 border-b border-[var(--grid-line)] pb-3">
                      <span className={`${config.textColor}`}>{config.icon}</span>
                      <h4 className="font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-[var(--paper-ink)]">
                        {entry.label}
                      </h4>
                    </div>
                    {/* Items */}
                    <ul className="space-y-3">
                      {entry.items.map((item: string, i: number) => (
                        <li
                          key={i}
                          ref={(el) => {
                            if (!swotItemRefs.current[idx]) swotItemRefs.current[idx] = []
                            swotItemRefs.current[idx][i] = el
                          }}
                          className="flex items-start gap-3 font-sans"
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-none ${config.dotColor} mt-2 flex-shrink-0`}
                          />
                          <p className="text-[14px] sm:text-[15px] text-[var(--paper-ink)] leading-relaxed font-normal">{item}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
