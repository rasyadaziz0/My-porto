"use client"

import React, { useRef, useLayoutEffect } from "react"
import { Mail } from "lucide-react"
import { ActionButton } from "../shared/action-button"
import { FooterAnimator } from "./footer-animator"
import { FooterConfig } from "./footer-config"

export function MagneticSocialButton({
  href,
  getHref,
  icon,
  label,
  lang,
  whatsappMessage,
}: {
  href?: string
  getHref?: (lang: string, msg: string) => string
  icon: React.ReactNode
  label: string
  lang?: string
  whatsappMessage?: string
}) {
  const buttonRef = useRef<HTMLAnchorElement>(null)
  const iconRef = useRef<HTMLSpanElement>(null)

  const finalHref = FooterConfig.resolveHref(href, getHref, lang, whatsappMessage)

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    FooterAnimator.handleMagneticMove(buttonRef.current, iconRef.current, e)
  }

  const handleMouseLeave = () => {
    FooterAnimator.handleMagneticLeave(buttonRef.current, iconRef.current)
  }

  return (
    <a
      ref={buttonRef}
      href={finalHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="w-11 h-11 rounded-full glass-panel flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all duration-300 hover:shadow-[0_0_12px_rgba(6,182,212,0.15)]"
    >
      <span ref={iconRef}>{icon}</span>
    </a>
  )
}

export function AnimatedYear({ year }: { year: number }) {
  const yearRef = useRef<HTMLSpanElement>(null)
  const prevYearRef = useRef(year)

  useLayoutEffect(() => {
    const ctx = FooterAnimator.animateYearCounter(
      yearRef.current,
      prevYearRef.current,
      year,
      (endYear) => {
        prevYearRef.current = endYear
      }
    )
    return () => {
      if (ctx) ctx.revert()
    }
  }, [year])

  return <span ref={yearRef}>{year}</span>
}

export function MagneticContactButton({ children }: { children: React.ReactNode }) {
  const buttonRef = useRef<HTMLAnchorElement>(null)
  const contentRef = useRef<HTMLSpanElement>(null)

  const href = FooterConfig.getGmailHref()

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    FooterAnimator.handleMagneticMove(buttonRef.current, contentRef.current, e)
  }

  const handleMouseLeave = () => {
    FooterAnimator.handleMagneticLeave(buttonRef.current, contentRef.current)
  }

  return (
    <ActionButton
      ref={buttonRef}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      variant="gradient"
      className="mt-8 ripple-container"
    >
      <Mail className="w-4 h-4" />
      <span ref={contentRef}>{children}</span>
    </ActionButton>
  )
}

export function SimpleSocialButton({
  href,
  getHref,
  icon,
  label,
  lang,
  whatsappMessage,
}: {
  href?: string
  getHref?: (lang: string, msg: string) => string
  icon: React.ReactNode
  label: string
  lang?: string
  whatsappMessage?: string
}) {
  const finalHref = FooterConfig.resolveHref(href, getHref, lang, whatsappMessage)

  return (
    <a
      href={finalHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="w-11 h-11 rounded-full glass-panel flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all duration-300"
    >
      {icon}
    </a>
  )
}

export function SimpleContactButton({ children, href }: { children: React.ReactNode; href: string }) {
  return (
    <ActionButton href={href} variant="gradient" className="mt-6">
      <Mail className="w-4 h-4" />
      <span>{children}</span>
    </ActionButton>
  )
}
