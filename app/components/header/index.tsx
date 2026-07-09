"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { motion, useScroll, useMotionValueEvent } from "motion/react"
import { useLanguage } from "../../lib/LanguageContext"
import { HeaderConfig } from "./header-config"
import { HeaderController } from "./header-controller"
import { HeaderNavItem, LanguageSwitcher } from "./header-nav"

export function Header() {
  const [hidden, setHidden] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [activeSection, setActiveSection] = useState<string>("")
  const [blurIntensity, setBlurIntensity] = useState(HeaderConfig.MIN_BLUR)
  const { scrollY } = useScroll()
  const { lang, setLang } = useLanguage()
  const navRefs = useRef<(HTMLAnchorElement | null)[]>([])

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    const controller = new HeaderController((sectionId) => {
      setActiveSection(sectionId)
    })

    controller.initObserver()
    return () => controller.disconnect()
  }, [mounted])

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0
    HeaderController.handleScrollChange(latest, previous, setHidden, setBlurIntensity)
  })

  const handleNavRef = useCallback((index: number, el: HTMLAnchorElement | null) => {
    navRefs.current[index] = el
  }, [])

  return (
    <motion.header
      initial={{ y: 0, opacity: 1 }}
      animate={{
        y: hidden ? -100 : 0,
        opacity: hidden ? 0 : 1,
      }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="fixed top-0 sm:top-4 left-0 sm:left-1/2 sm:-translate-x-1/2 z-50 w-full max-w-7xl px-0 sm:px-6"
    >
      <nav
        className="blueprint-panel rounded-none sm:rounded-md px-3 sm:px-6 py-2 sm:py-2.5 flex items-center justify-between border-x-0 sm:border-x border-t-0 sm:border-t border-b border-[var(--grid-line)] bg-[var(--blueprint)]/98 sm:bg-[var(--panel-bg)]/90 shadow-lg overflow-hidden"
        style={{
          backdropFilter: `blur(${blurIntensity}px)`,
          WebkitBackdropFilter: `blur(${blurIntensity}px)`,
        }}
      >
        <div className="hidden lg:flex items-center gap-2 font-mono text-xs text-[var(--signal)] font-bold shrink-0 mr-4">
          <span>[REF // WEB PORTFOLIO BP.A]</span>
          <span className="text-[var(--grid-line)] font-normal">|</span>
        </div>

        {/* Scrollable Navigation Links */}
        <div className="flex-1 overflow-x-auto scrollbar-none py-0.5 mr-2 sm:mr-4">
          <ul className="flex items-center gap-1 sm:gap-2 relative shrink-0 w-max">
            {HeaderConfig.NAV_LINKS.map((link, index) => (
              <HeaderNavItem
                key={link.label}
                link={link}
                index={index}
                isActive={activeSection === link.sectionId}
                onRef={(el) => handleNavRef(index, el)}
              />
            ))}
          </ul>
        </div>

        {/* Anchored Language Switcher — Rendered immediately on all screens without waiting for mounted state */}
        <div className="shrink-0 flex items-center pl-2 sm:pl-3 border-l border-[var(--grid-line)] z-20">
          <LanguageSwitcher lang={lang} setLang={setLang} />
        </div>
      </nav>
    </motion.header>
  )
}
