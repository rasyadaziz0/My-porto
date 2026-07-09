"use client"

import { useRef, useLayoutEffect } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/dist/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

interface SectionDividerProps {
  variant?: "default" | "glow"
}

export function SectionDivider({ variant = "default" }: SectionDividerProps) {
  const dividerRef = useRef<HTMLDivElement>(null)
  const lineLeftRef = useRef<HTMLDivElement>(null)
  const lineRightRef = useRef<HTMLDivElement>(null)
  const diamondRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const el = dividerRef.current
    if (!el) return

    const ctx = gsap.context(() => {
      // Lines expand from center
      gsap.set([lineLeftRef.current, lineRightRef.current], {
        scaleX: 0,
      })
      gsap.set(diamondRef.current, { scale: 0, opacity: 0 })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      })

      tl.to(diamondRef.current, {
        scale: 1,
        opacity: 0.6,
        duration: 0.4,
        ease: "back.out(1.7)",
      })
        .to(
          lineLeftRef.current,
          {
            scaleX: 1,
            duration: 0.6,
            ease: "power3.out",
          },
          "-=0.2"
        )
        .to(
          lineRightRef.current,
          {
            scaleX: 1,
            duration: 0.6,
            ease: "power3.out",
          },
          "-=0.6"
        )
    }, el)

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={dividerRef}
      className="relative flex items-center justify-center py-6 max-w-5xl mx-auto px-6"
      aria-hidden="true"
    >
      {/* Left line */}
      <div
        ref={lineLeftRef}
        className="flex-1 border-t border-dashed border-[var(--grid-line)]"
        style={{ transformOrigin: "right center" }}
      />

      {/* Center blueprint marker */}
      <div
        ref={diamondRef}
        className="mx-4 shrink-0 font-mono text-xs text-[var(--signal)] border border-[var(--grid-line)] bg-[var(--blueprint)] px-2 py-0.5"
      >
        [+ CUT LINE +]
      </div>

      {/* Right line */}
      <div
        ref={lineRightRef}
        className="flex-1 border-t border-dashed border-[var(--grid-line)]"
        style={{ transformOrigin: "left center" }}
      />
    </div>
  )
}
