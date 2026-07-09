"use client"

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"
import { useWorkGridData } from "./shared"
import { WorkGridAnimator } from "./work-grid-animator"
import { WorkGridCard } from "./work-grid-card"

export function WorkGrid() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const headerWordsRef = useRef<HTMLHeadingElement>(null)
  const timelineTrackRef = useRef<HTMLDivElement>(null)
  const progressLineRef = useRef<HTMLDivElement>(null)
  const dotEls = useRef<(HTMLDivElement | null)[]>([])

  const [mounted, setMounted] = useState(false)
  const { t, lang, timelineItems, titlePrefixWords, titleHighlightWords } = useWorkGridData()

  const handleDotMount = useCallback((index: number, el: HTMLDivElement | null) => {
    dotEls.current[index] = el
  }, [])

  useEffect(() => {
    setMounted(true)
  }, [])

  useLayoutEffect(() => {
    if (!mounted) return

    const animator = new WorkGridAnimator({
      section: sectionRef.current,
      header: headerRef.current,
      headerWords: headerWordsRef.current,
      timelineTrack: timelineTrackRef.current,
      progressLine: progressLineRef.current,
      dots: dotEls.current,
    })

    animator.initHeaderAnimations()
  }, [mounted])

  useLayoutEffect(() => {
    if (!mounted) return

    const animator = new WorkGridAnimator({
      section: sectionRef.current,
      header: headerRef.current,
      headerWords: headerWordsRef.current,
      timelineTrack: timelineTrackRef.current,
      progressLine: progressLineRef.current,
      dots: dotEls.current,
    })

    const raf = requestAnimationFrame(() => {
      animator.initTrackAnimations()
    })

    return () => {
      cancelAnimationFrame(raf)
      animator.revert()
    }
  }, [mounted, timelineItems.length])

  return (
    <section id="work" className="relative py-16 px-6 lg:px-16 overflow-hidden">
      <div className="crosshair top-4 left-6">+</div>
      <div className="crosshair top-4 right-6">+</div>

      <div ref={sectionRef} className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 w-full grid grid-cols-1 lg:grid-cols-[140px_1fr] gap-6 lg:gap-16">
        {/* Section index column */}
        <div>
          <div className="section-index text-[var(--signal)] font-semibold mb-2">02 — SELECTED WORK</div>
          <div className="text-[10px] font-mono text-[var(--steel)] leading-tight border-l border-[var(--grid-line)] pl-2">
            SHEET: 03/06<br />
            SCALE: TIME/LOG
          </div>
        </div>

        {/* Content column */}
        <div>
          <div ref={headerRef} className="mb-14 text-left">
            <div className="leader-line mb-3">[REF-03: CAREER &amp; PROJECT DEPLOYMENTS]</div>
            <h2
              ref={headerWordsRef}
              className="font-mono font-bold text-3xl sm:text-4xl lg:text-5xl text-[var(--paper-ink)] tracking-tight leading-tight"
            >
              {titlePrefixWords.join(" ")}{" "}
              <span className="font-normal text-[var(--signal)]">
                // {titleHighlightWords.join(" ")}
              </span>
            </h2>
          </div>

          <div ref={timelineTrackRef} className="relative pl-7 md:pl-10">
            <div
              className="absolute left-[7px] md:left-[9px] top-0 bottom-0 w-[2px] rounded-none border-l border-dashed border-[var(--grid-line)]"
            />

            <div
              ref={progressLineRef}
              className="absolute left-[7px] md:left-[9px] top-0 bottom-0 w-[2px] rounded-none shadow-[0_0_8px_rgba(255,106,61,0.6)]"
              style={{ background: "var(--signal)" }}
            />

            <div className="flex flex-col gap-8 md:gap-12">
              {timelineItems.map((item, index) => (
                <WorkGridCard
                  key={`${item.title}-${index}`}
                  item={item}
                  index={index}
                  lang={lang}
                  onDotMount={handleDotMount}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
