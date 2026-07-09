"use client"

import { useCallback, useLayoutEffect, useRef, type MouseEvent } from "react"
import { type TimelineItem } from "./shared"
import { WorkGridConfig } from "./work-grid-config"
import { WorkGridAnimator } from "./work-grid-animator"

export function WorkGridCard({
  item,
  index,
  lang,
  onDotMount,
}: {
  item: TimelineItem
  index: number
  lang: string
  onDotMount: (index: number, el: HTMLDivElement | null) => void
}) {
  const cardRef = useRef<HTMLDivElement>(null)

  const dotCallbackRef = useCallback(
    (el: HTMLDivElement | null) => {
      onDotMount(index, el)
    },
    [index, onDotMount]
  )

  const badge = WorkGridConfig.getCategoryBadge(item, lang)

  useLayoutEffect(() => {
    WorkGridAnimator.animateCardIn(cardRef.current, index)
    return () => {
      WorkGridAnimator.killCardTriggers(cardRef.current)
    }
  }, [index])

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    WorkGridAnimator.handleMouseMove(cardRef.current, event)
  }

  const handleMouseLeave = () => {
    WorkGridAnimator.handleMouseLeave(cardRef.current)
  }

  const handleMouseEnter = () => {
    WorkGridAnimator.handleMouseEnter(cardRef.current)
  }

  return (
    <div className="relative flex items-start">
      <div
        ref={dotCallbackRef}
        className="
          relative z-10 flex-shrink-0
          w-3 h-3 md:w-3.5 md:h-3.5
          rounded-none
          border-2 border-[var(--signal)]
          mt-7 md:mt-8
          -ml-[21px] md:-ml-[27px]
          mr-3 md:mr-5
          transition-all duration-300
        "
        style={{
          background: "var(--blueprint)",
          boxShadow: "0 0 10px rgba(255,106,61,0.5)",
        }}
      />

      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={handleMouseEnter}
        className={`
          group relative flex-1 blueprint-panel-interactive rounded-lg p-5 sm:p-7
          cursor-pointer ${WorkGridConfig.borderHover[item.accentColor]}
        `}
      >
        <div className="hidden sm:block crosshair top-2 right-2">+</div>
        <div className="hidden sm:block crosshair bottom-2 left-2">+</div>

        <div className="relative z-10">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span
              className={`
                px-2.5 py-0.5 text-[10px] font-mono tracking-widest
                rounded border ${badge.className}
              `}
            >
              {badge.text}
            </span>
            <span className="text-xs font-mono text-[var(--steel)] font-semibold">[TIMEFRAME: {item.period}]</span>
          </div>

          <div className="flex items-start gap-3 mb-2">
            <div
              className={`
                w-10 h-10 rounded flex items-center justify-center flex-shrink-0
                bg-gradient-to-br ${WorkGridConfig.iconBg[item.accentColor]}
                border border-[var(--grid-line)] group-hover:border-[var(--signal)]
                transition-all duration-300
              `}
            >
              <span className="text-[var(--paper-ink)]">{item.icon}</span>
            </div>
            <div className="min-w-0">
              <h3 className="text-lg sm:text-xl font-bold font-mono text-[var(--paper-ink)] tracking-tight leading-tight group-hover:text-[var(--signal)] transition-colors">
                {item.title}
              </h3>
              <p className="text-[14px] sm:text-sm text-[var(--signal)] font-sans font-medium leading-tight mt-1">{item.subtitle}</p>
            </div>
          </div>

          <p className="text-[15px] sm:text-base text-[var(--paper-ink)] leading-relaxed sm:leading-7 mt-3.5 font-sans font-normal">
            {item.description}
          </p>

          {/* Blueprint footnote citations for tags */}
          <div className="mt-4 border-t border-[var(--grid-line)] pt-3 footnote-list flex flex-wrap gap-x-2 gap-y-1">
            {item.tags.map((tag, idx) => (
              <span key={tag} className="text-xs font-mono text-[var(--paper-ink)]">
                <span className="marker font-semibold text-[var(--signal)] mr-1">[{idx + 1}]</span>
                {tag}
                {idx < item.tags.length - 1 && <span className="mx-2 text-[var(--grid-line)]">|</span>}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
