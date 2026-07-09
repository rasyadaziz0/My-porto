"use client"

import { useRef, useLayoutEffect } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/dist/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

export function CharReveal({
  text,
  delay = 0,
  className = "",
  innerClassName = "gradient-cyan-purple",
}: {
  text: string
  delay?: number
  className?: string
  innerClassName?: string
}) {
  const containerRef = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    if (!containerRef.current) return
    const chars = containerRef.current.querySelectorAll(".char")
    if (chars.length === 0) return

    const ctx = gsap.context(() => {
      gsap.set(chars, { y: 60, opacity: 0 })
      gsap.to(chars, {
        y: 0,
        opacity: 1,
        stagger: 0.03,
        duration: 0.6,
        delay,
        ease: "power3.out",
      })
    }, containerRef)

    return () => ctx.revert()
  }, [delay, text])

  const totalChars = Math.max(text.replace(/\s+/g, "").length, 1)
  const gradient =
    innerClassName === "gradient-purple-cyan"
      ? "linear-gradient(90deg, rgb(192 132 252), rgb(34 211 238))"
      : "linear-gradient(90deg, rgb(34 211 238), rgb(103 232 249), rgb(168 85 247))"
  let charIndex = 0

  return (
    <span ref={containerRef} className={`inline-block ${className}`}>
      {text.split(" ").map((word, wordIndex, arr) => (
        <span key={wordIndex} className="inline-block whitespace-nowrap">
          {word.split("").map((char, i) => {
            const position = totalChars > 1 ? (charIndex / (totalChars - 1)) * 100 : 50
            const style = {
              backgroundImage: gradient,
              backgroundSize: `${totalChars * 100}% 100%`,
              backgroundPosition: `${position}% 50%`,
            }
            charIndex += 1

            return (
              <span
                key={i}
                className="char inline-block bg-clip-text text-transparent"
                style={style}
              >
                {char}
              </span>
            )
          })}
          {wordIndex < arr.length - 1 && (
            <span className="char inline-block">&nbsp;</span>
          )}
        </span>
      ))}
    </span>
  )
}
