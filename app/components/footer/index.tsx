"use client"

import { useRef, useLayoutEffect, useState, useEffect } from "react"
import { useLanguage } from "../../lib/LanguageContext"
import { FooterAnimator } from "./footer-animator"
import { FooterConfig } from "./footer-config"
import {
  MagneticSocialButton,
  MagneticContactButton,
  AnimatedYear,
  SimpleSocialButton,
  SimpleContactButton,
} from "./footer-buttons"

export function Footer() {
  const [currentYear, setCurrentYear] = useState(() => new Date().getFullYear())
  const { t, lang } = useLanguage()

  const footerRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const line1Ref = useRef<HTMLSpanElement>(null)
  const line2Ref = useRef<HTMLSpanElement>(null)
  const descRef = useRef<HTMLParagraphElement>(null)
  const buttonRef = useRef<HTMLDivElement>(null)
  const socialRef = useRef<HTMLDivElement>(null)
  const statusRef = useRef<HTMLDivElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const now = new Date()
    const nextYear = new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0, 0)
    const msUntilNextYear = nextYear.getTime() - now.getTime()

    const timeoutId = window.setTimeout(() => {
      setCurrentYear(new Date().getFullYear())
    }, msUntilNextYear + 1000)

    return () => window.clearTimeout(timeoutId)
  }, [currentYear])

  useLayoutEffect(() => {
    const animator = new FooterAnimator({
      footer: footerRef.current,
      card: cardRef.current,
      line1: line1Ref.current,
      line2: line2Ref.current,
      desc: descRef.current,
      button: buttonRef.current,
      social: socialRef.current,
      status: statusRef.current,
      bottom: bottomRef.current,
    })

    animator.init()
    return () => animator.revert()
  }, [])

  const socialItems = FooterConfig.getSocialLinks(t)

  return (
    <footer id="contact" className="relative py-16 px-6 lg:px-16 overflow-hidden">
      <div className="crosshair top-4 left-6">+</div>
      <div className="crosshair top-4 right-6">+</div>

      {/* CUT LINE marker */}
      <div className="max-w-7xl mx-auto w-full mb-12 flex items-center gap-4 text-[var(--grid-line)] font-mono text-xs">
        <span className="text-[var(--signal)] font-semibold">05 — TRANSMISSION CHANNEL // SHEET: 06/06</span>
        <div className="h-[1px] flex-grow border-t border-dashed border-[var(--grid-line)]" />
        <span className="text-[10px] tracking-widest text-[var(--steel)]">[EOF / FINAL DRAWING]</span>
      </div>

      {/* ── Mobile View ── */}
      <div className="md:hidden max-w-7xl mx-auto w-full">
        <div className="blueprint-panel rounded p-6 relative">
          <div className="crosshair top-2 right-2">+</div>
          <div className="crosshair bottom-2 left-2">+</div>
          <div className="leader-line mb-3">[REF-06: COMMUNICATION PROTOCOL]</div>
          <h3 className="text-2xl font-mono font-bold text-[var(--paper-ink)] tracking-tight leading-tight">
            <span className="text-balance">
              {t.footer.build}
              <br />
              <span className="text-[var(--signal)] font-normal">
                // {t.footer.extraordinary}
              </span>
            </span>
          </h3>
          <p className="mt-4 text-[var(--steel)] font-mono leading-relaxed text-sm">{t.footer.desc}</p>
          <div className="mt-6">
            <SimpleContactButton href={FooterConfig.getMailtoHref()}>{t.footer.btnText}</SimpleContactButton>
          </div>
          <div className="mt-8 flex items-center gap-3 flex-wrap">
            {socialItems.map((link) => (
              <SimpleSocialButton
                key={link.label}
                href={link.href}
                getHref={link.getHref}
                icon={link.icon}
                label={link.label}
                lang={lang}
                whatsappMessage={t.footer.whatsappMessage}
              />
            ))}
          </div>
          <div className="mt-6 inline-flex items-center gap-3 border border-[var(--grid-line)] bg-[var(--blueprint)] px-4 py-2 rounded font-mono">
            <div className="relative">
              <div className="w-2 h-2 rounded-none bg-[var(--signal)] animate-pulse" />
            </div>
            <span className="text-xs text-[var(--paper-ink)]">[STATUS: {t.footer.available.toUpperCase()}]</span>
          </div>
        </div>

        {/* CAD Stamp Table Mobile */}
        <div className="mt-6 border border-[var(--grid-line)] bg-[var(--blueprint)] p-4 font-mono text-xs text-[var(--steel)] grid grid-cols-2 gap-2">
          <div>DRAWN BY:<br /><span className="text-[var(--paper-ink)] font-bold">{t.cvData.name}</span></div>
          <div>DATE:<br /><span className="text-[var(--paper-ink)]"><AnimatedYear year={currentYear} /></span></div>
          <div className="col-span-2 border-t border-[var(--grid-line)] pt-2 mt-1">SCALE: 1:1 &nbsp;|&nbsp; SHEET: 06/06 &nbsp;|&nbsp; REV: BP.A</div>
        </div>
      </div>

      {/* ── Desktop View ── */}
      <div ref={footerRef} className="hidden md:block max-w-7xl mx-auto w-full">
        <div ref={cardRef} className="blueprint-panel rounded p-8 sm:p-12 relative shadow-2xl">
          <div className="crosshair top-3 right-3">+</div>
          <div className="crosshair bottom-3 left-3">+</div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="leader-line mb-3">[REF-06: COMMUNICATION PROTOCOL]</div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-mono font-bold text-[var(--paper-ink)] tracking-tight leading-tight">
                <span className="text-balance inline-block">
                  <span ref={line1Ref} className="inline-block">{t.footer.build}</span>
                  <br />
                  <span ref={line2Ref} className="inline-block text-[var(--signal)] font-normal">// {t.footer.extraordinary}</span>
                </span>
              </h3>
              <p ref={descRef} className="mt-4 text-[var(--steel)] max-w-md leading-relaxed font-mono text-sm sm:text-base">
                {t.footer.desc}
              </p>
              <div ref={buttonRef} className="mt-6"><MagneticContactButton>{t.footer.btnText}</MagneticContactButton></div>
            </div>
            <div className="flex flex-col items-start lg:items-end gap-8">
              <div ref={socialRef} className="flex items-center gap-3 flex-wrap justify-end">
                {socialItems.map((link) => (
                  <MagneticSocialButton
                    key={link.label}
                    href={link.href}
                    getHref={link.getHref}
                    icon={link.icon}
                    label={link.label}
                    lang={lang}
                    whatsappMessage={t.footer.whatsappMessage}
                  />
                ))}
              </div>
              <div ref={statusRef} className="flex items-center gap-3 border border-[var(--grid-line)] bg-[var(--blueprint)] px-4 py-2.5 rounded font-mono">
                <div className="relative"><div className="w-2.5 h-2.5 rounded-none bg-[var(--signal)] shadow-[0_0_8px_rgba(255,106,61,0.8)] animate-pulse" /></div>
                <span className="text-xs text-[var(--paper-ink)]">[SYS_STATUS: {t.footer.available.toUpperCase()}]</span>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Drawing CAD Stamp Title Block Footer */}
        <div ref={bottomRef} className="mt-6 border border-[var(--grid-line)] bg-[var(--blueprint)] grid grid-cols-4 font-mono text-xs text-[var(--steel)] divide-x divide-[var(--grid-line)]">
          <div className="p-3">
            <span className="text-[10px] block text-[var(--steel)]">PROJECT ARCHITECT / DRAWN BY:</span>
            <span className="font-bold text-[var(--paper-ink)] text-sm">{t.cvData.name}</span>
          </div>
          <div className="p-3">
            <span className="text-[10px] block text-[var(--steel)]">SYSTEM DOCUMENTATION:</span>
            <span className="text-[var(--paper-ink)] font-semibold">WEB PORTFOLIO BP.A</span>
          </div>
          <div className="p-3">
            <span className="text-[10px] block text-[var(--steel)]">SHEET / SCALE:</span>
            <span className="text-[var(--signal)] font-bold">06 OF 06 [1:1 FULL]</span>
          </div>
          <div className="p-3 flex items-center justify-between">
            <div>
              <span className="text-[10px] block text-[var(--steel)]">COPYRIGHT:</span>
              <span className="text-[var(--paper-ink)] font-semibold">&copy; <AnimatedYear year={currentYear} /> ALL RIGHTS RESERVED</span>
            </div>
            <div className="text-[18px] text-[var(--grid-line)] font-bold">+</div>
          </div>
        </div>
      </div>
    </footer>
  )
}
