"use client"

import { useLanguage } from "../../lib/LanguageContext"
import dynamic from "next/dynamic"
import { useRef, useLayoutEffect, useState, useEffect } from "react"
import { HeroAnimator } from "./hero-animator"

const Lanyard = dynamic(() => import("../shared/lanyard"), { ssr: false })

export function Hero() {
  const { t, lang, setLang } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)
  const titleBlockRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const lanyardWrapperRef = useRef<HTMLDivElement>(null)
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    setNow(new Date())
    const interval = setInterval(() => {
      setNow(new Date())
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const formattedDate = now
    ? now.toLocaleDateString(lang === "id" ? "id-ID" : "en-US", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).toUpperCase()
    : "LOADING..."

  const formattedTime = now
    ? now.toLocaleTimeString(lang === "id" ? "id-ID" : "en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    })
    : "--:--:--"

  const coreSkills = t.cvData.skills.slice(0, 5)

  useLayoutEffect(() => {
    if (!sectionRef.current || !titleBlockRef.current || !contentRef.current) return
    const ctx = HeroAnimator.animateBlueprintEntrance(
      sectionRef.current,
      titleBlockRef.current,
      contentRef.current
    )
    let lanyardCtx: any = null
    if (lanyardWrapperRef.current) {
      lanyardCtx = HeroAnimator.animateLanyard(lanyardWrapperRef.current)
    }
    return () => {
      ctx.revert()
      if (lanyardCtx) lanyardCtx.revert()
    }
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative min-h-[92vh] lg:min-h-[88vh] px-5 sm:px-12 lg:px-16 pt-14 sm:pt-24 flex flex-col justify-between overflow-visible"
    >
      {/* Corner Crosshairs */}
      <div className="hidden sm:block crosshair top-6 left-6">+</div>
      <div className="hidden sm:block crosshair top-6 right-6">+</div>
      <div className="hidden sm:block crosshair bottom-6 left-6">+</div>
      <div className="hidden sm:block crosshair bottom-6 right-6">+</div>

      {/* Title block — kop halaman teknik CAD (Desktop Only) */}
      <div ref={titleBlockRef} className="hidden sm:grid title-block mb-6 sm:mb-8 shadow-lg max-w-7xl mx-auto w-full rounded-md overflow-hidden">
        <div className="font-bold text-[var(--paper-ink)] flex items-center justify-between gap-4">
          <span>PROJECT ARCHITECT: {t.cvData.name}</span>
          <span className="dimension-tag bg-[var(--signal)]/15 text-[var(--signal)] border-[var(--signal)]/40 font-bold">
            STATUS: ACTIVE
          </span>
        </div>
        <div>SHEET: 01 OF 06</div>
        <div className="flex items-center gap-1.5 font-mono text-xs overflow-hidden">
          <span className="text-[var(--steel)] shrink-0">DATE:</span>
          <span className="text-[var(--paper-ink)] font-bold shrink-0">{formattedDate}</span>
          <span className="text-[var(--grid-line)] shrink-0">|</span>
          <span className="text-[var(--signal)] font-bold animate-pulse tracking-wide shrink-0">{formattedTime}</span>
        </div>
        <div>SCALE: 1:1 [RESPONSIVE]</div>
      </div>

      {/* Main Body */}
      <div ref={contentRef} className="flex-1 grid grid-cols-1 lg:grid-cols-[90px_1fr_420px] xl:grid-cols-[100px_1fr_460px] gap-4 sm:gap-6 lg:gap-8 py-2 max-w-7xl mx-auto w-full items-center">
        {/* Widescreen Section Index Column (Hidden on Mobile/Tablet to keep hero message instant & focused) */}
        <div className="cad-element self-start hidden lg:block">
          <div className="section-index text-[var(--signal)] font-semibold mb-2">00 — ABSTRACT</div>
          <div className="text-[10px] font-mono text-[var(--steel)] leading-tight border-l border-[var(--grid-line)] pl-2">
            COORD: 0.00, 0.00<br />
            VIEW: PRIMARY
          </div>
        </div>

        <div className="space-y-3.5 sm:space-y-4">
          {/* Mobile-Only Compact CAD Status Bar & Live Real-time Clock */}
          <div className="sm:hidden flex items-center justify-between py-2 px-3 rounded-lg bg-[var(--panel-bg)]/95 border border-[var(--grid-line)] mb-2 text-[10.5px] font-mono shadow-md overflow-hidden">
            <span className="flex items-center gap-1.5 text-[var(--signal)] font-bold shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--signal)] animate-pulse"></span>
              CAD BP.A
            </span>
            <div className="flex items-center gap-1.5 sm:gap-2 font-semibold shrink-0">
              <span className="text-[var(--steel)]">{formattedDate}</span>
              <span className="text-[var(--grid-line)]">|</span>
              <span className="text-[var(--signal)] font-bold animate-pulse tracking-wide">{formattedTime}</span>
            </div>
          </div>

          <div className="cad-element">
            <div className="leader-line mb-1.5 sm:mb-2.5">[REF-01: BEGINNER INTERMEDIATE]</div>
            <h1 className="font-mono font-bold text-[var(--paper-ink)] leading-[1.08] text-3xl sm:text-5xl lg:text-6xl tracking-tight">
              {t.cvData.name}
            </h1>
          </div>

          <div className="cad-element">
            <p className="font-mono text-base sm:text-lg text-[var(--signal)] tracking-wide font-medium">
              // Software engineer &amp; tech enthusiast.
            </p>
          </div>

          <div className="cad-element max-w-xl space-y-3 bg-[var(--panel-bg)]/90 border border-[var(--grid-line)] p-5 sm:p-6 rounded-lg shadow-md relative">
            <div className="hidden sm:block crosshair top-2 right-2">+</div>
            <div className="dimension-tag absolute -top-3 right-4 bg-[var(--blueprint)] px-2">SPEC SUMMARY</div>
            {t.cvData.about.map((paragraph: string, idx: number) => (
              <p key={idx} className="font-sans text-[15px] sm:text-base text-[var(--paper-ink)] leading-relaxed sm:leading-7 font-normal">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Technical leader lines and footnote citations for core skills */}
          <div className="cad-element pt-1 sm:pt-1.5">
            <div className="leader-line mb-2">[SYS_CAPABILITIES: CORE SPECIFICATIONS]</div>
            <div className="footnote-list flex flex-wrap gap-x-2.5 gap-y-1.5 bg-[var(--blueprint)]/80 p-3 sm:p-3.5 border border-[var(--grid-line)] rounded-lg">
              {coreSkills.map((skill: string, idx: number) => (
                <span key={skill} className="text-xs sm:text-sm font-mono text-[var(--paper-ink)] flex items-center">
                  <span className="text-[var(--signal)] font-bold mr-1 font-mono">[{idx + 1}]</span>
                  {skill}
                  {idx < coreSkills.length - 1 && <span className="mx-2 text-[var(--grid-line)]">|</span>}
                </span>
              ))}
            </div>
          </div>

          {/* Action buttons with interactive signal hover */}
          <div className="cad-element pt-2 sm:pt-3 flex items-center gap-4 sm:gap-5">
            <a
              href="#about-me"
              className="px-5 py-2.5 font-mono text-xs sm:text-sm tracking-wider uppercase font-semibold bg-[var(--signal)] text-white border border-[var(--signal)] rounded hover:bg-transparent hover:text-[var(--signal)] transition-all duration-300 shadow-[0_0_15px_rgba(255,106,61,0.3)]"
            >
              {t.hero.workBtn} &rarr;
            </a>
            <a
              href="#contact"
              className="px-5 py-2.5 font-mono text-xs sm:text-sm tracking-wider uppercase text-[var(--steel)] border border-[var(--grid-line)] rounded hover:border-[var(--signal)] hover:text-[var(--paper-ink)] transition-all duration-300"
            >
              {t.hero.contactBtn}
            </a>
          </div>
        </div>

        {/* 3D Lanyard Visualization Column (Clean, unclipped, gallery-grade 3D ID Card without top overlap) */}
        <div ref={lanyardWrapperRef} className="cad-element relative h-[480px] sm:h-[560px] lg:h-[620px] w-full flex flex-col justify-center items-center overflow-visible pointer-events-auto z-10">
          <Lanyard position={[0, -4, 34]} gravity={[0, -40, 0]} fov={24} />
          <div className="absolute bottom-2 right-2 sm:right-4 z-10 bg-[var(--blueprint)]/95 border border-[var(--grid-line)] px-3 py-1.5 text-[10px] sm:text-xs font-mono text-[var(--signal)] shadow-md pointer-events-none tracking-wider">
            [INTERACTIVE 3D ASSET // DRAG TO TEST PHYSICS]
          </div>
        </div>
      </div>

      {/* Bottom dimension callout bar */}
      <div className="py-3 border-t border-[var(--grid-line)] flex items-center justify-between text-[11px] font-mono text-[var(--steel)]">
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[var(--signal)] animate-pulse" />
          SYSTEM STATUS: ONLINE &amp; RESPONSIVE
        </span>
        <span className="hidden sm:inline">[DIM: 1920x1080 VIEWPORT COMPATIBLE]</span>
      </div>
    </section>
  )
}
