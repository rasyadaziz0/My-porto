"use client"

import React from "react"
import { motion, AnimatePresence } from "motion/react"
import { type NavLinkItem } from "./header-config"
import { type Locale } from "../../lib/LanguageContext"

export function HeaderNavItem({
  link,
  index,
  isActive,
  onRef,
}: {
  link: NavLinkItem
  index: number
  isActive: boolean
  onRef: (el: HTMLAnchorElement | null) => void
}) {
  return (
    <motion.li
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.1 * index + 0.5, duration: 0.4 }}
    >
      <motion.a
        ref={onRef}
        href={link.href}
        className={`relative px-2 sm:px-3.5 py-1 sm:py-1.5 text-[11px] sm:text-xs font-mono font-medium
                 transition-all duration-300 rounded inline-block whitespace-nowrap border
                 ${
                   isActive
                     ? "text-[var(--paper-ink)] bg-[var(--panel-bg)] border-[var(--signal)] shadow-sm font-bold"
                     : "text-[var(--steel)] border-transparent hover:text-[var(--paper-ink)] hover:border-[var(--grid-line)]"
                 }
                 tracking-wider uppercase`}
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.95 }}
      >
        {link.label}

        {/* Active line indicator */}
        <AnimatePresence>
          {isActive && (
            <motion.span
              className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-3 h-[2px] rounded-none bg-[var(--signal)]"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              exit={{ scaleX: 0, opacity: 0 }}
              transition={{ duration: 0.2, ease: "backOut" }}
              layoutId="active-nav-dot"
            />
          )}
        </AnimatePresence>
      </motion.a>
    </motion.li>
  )
}

export function LanguageSwitcher({
  lang,
  setLang,
}: {
  lang: Locale
  setLang: (l: Locale) => void
}) {
  return (
    <div className="flex items-center rounded border border-[var(--grid-line)] bg-[var(--panel-bg)] p-1 shrink-0 shadow-md">
      <button
        onClick={() => setLang("en")}
        aria-label="Switch to English"
        className={`px-2 sm:px-2.5 py-0.5 text-[11px] sm:text-xs font-mono font-bold rounded transition-all duration-200 ${
          lang === "en" ? "bg-[var(--signal)] text-white shadow-sm" : "text-[var(--steel)] hover:text-[var(--paper-ink)]"
        }`}
      >
        EN
      </button>
      <button
        onClick={() => setLang("id")}
        aria-label="Switch to Bahasa Indonesia"
        className={`px-2 sm:px-2.5 py-0.5 text-[11px] sm:text-xs font-mono font-bold rounded transition-all duration-200 ${
          lang === "id" ? "bg-[var(--signal)] text-white shadow-sm" : "text-[var(--steel)] hover:text-[var(--paper-ink)]"
        }`}
      >
        ID
      </button>
    </div>
  )
}
