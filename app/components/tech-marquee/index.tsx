"use client"

import { useRef, useLayoutEffect } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/dist/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

import { techStack } from "../../lib/data"
import { FaReact, FaPython, FaJava, FaUbuntu, FaFigma } from "react-icons/fa"
import { SiNextdotjs, SiTypescript, SiJavascript, SiTailwindcss, SiGreensock, SiSupabase, SiN8N, SiLangchain } from "react-icons/si"
import { TbApi } from "react-icons/tb"
import { MdDesignServices } from "react-icons/md"
import { BsTerminal } from "react-icons/bs"

const getTechIcon = (name: string) => {
  switch (name) {
    case "Next.js": return <SiNextdotjs />;
    case "React.js": return <FaReact />;
    case "TypeScript": return <SiTypescript />;
    case "JavaScript": return <SiJavascript />;
    case "Tailwind CSS": return <SiTailwindcss />;
    case "GSAP": return <SiGreensock />;
    case "Supabase": return <SiSupabase />;
    case "Python": return <FaPython />;
    case "Java": return <FaJava />;
    case "Ubuntu Server": return <FaUbuntu />;
    case "LangChain": return <SiLangchain />;
    case "n8n": return <SiN8N />;
    case "API Integration": return <TbApi />;
    case "Figma": return <FaFigma />;
    case "UI/UX Design": return <MdDesignServices />;
    default: return <BsTerminal />;
  }
};

function TechItem({ name }: { name: string }) {
  return (
    <div className="flex items-center gap-4 px-8 py-4 group cursor-default">
      <span className="text-2xl text-[var(--steel)] group-hover:text-[var(--signal)] transition-colors duration-200">
        {getTechIcon(name)}
      </span>
      <span className="text-base sm:text-lg font-mono text-[var(--paper-ink)] whitespace-nowrap tracking-tight group-hover:text-[var(--signal)] transition-colors duration-200">
        [{name}]
      </span>
      {/* Separator plus */}
      <span className="text-xs font-mono text-[var(--grid-line)] group-hover:text-[var(--signal)] transition-colors duration-200 ml-4">+</span>
    </div>
  )
}

export function TechMarquee() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLDivElement>(null)
  const marqueeRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(labelRef.current, {
        x: -30,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      })

      gsap.from(marqueeRef.current, {
        y: 20,
        opacity: 0,
        duration: 0.6,
        delay: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="tech" className="relative py-16 overflow-hidden">
      <div className="crosshair top-4 left-6 sm:left-12">+</div>
      <div className="crosshair top-4 right-6 sm:right-12">+</div>

      <div ref={sectionRef} className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 w-full grid grid-cols-1 lg:grid-cols-[140px_1fr] gap-6 lg:gap-12 items-end mb-8">
        {/* Section Index */}
        <div>
          <div className="section-index text-[var(--signal)] font-semibold mb-2">03 — TECH STACK</div>
          <div className="text-[10px] font-mono text-[var(--steel)] leading-tight border-l border-[var(--grid-line)] pl-2">
            SHEET: 04/06<br />
            REV: BP.A
          </div>
        </div>

        {/* Header Label */}
        <div ref={labelRef}>
          <div className="leader-line mb-2 sm:mb-3">[REF-04: SYSTEM DEPENDENCIES &amp; RUNTIMES]</div>
          <h3 className="font-mono font-bold text-3xl sm:text-4xl lg:text-5xl text-[var(--paper-ink)] tracking-tight">
            SPECIFIED <span className="font-normal text-[var(--signal)]">// TECHNOLOGIES</span>
          </h3>
        </div>
      </div>

      {/* Marquee Content - Full Width Edge-to-Edge CAD Ticker */}
      <div ref={marqueeRef} className="w-full border-y border-[var(--grid-line)] bg-[var(--panel-bg)]/90 py-5 sm:py-6 shadow-2xl relative overflow-hidden">
        <div className="crosshair top-2 left-6 sm:left-12">+</div>
        <div className="crosshair bottom-2 right-6 sm:right-12">+</div>
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-36 bg-gradient-to-r from-[var(--blueprint)] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-36 bg-gradient-to-l from-[var(--blueprint)] to-transparent z-10 pointer-events-none" />

        {/* Scrolling content */}
        <div className="flex overflow-hidden">
          <div className="flex shrink-0 animate-marquee">
            {[...techStack, ...techStack].map((tech, i) => (
              <TechItem key={`${tech}-${i}`} name={tech} />
            ))}
          </div>
          <div className="flex shrink-0 animate-marquee">
            {[...techStack, ...techStack].map((tech, i) => (
              <TechItem key={`${tech}-dup-${i}`} name={tech} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
