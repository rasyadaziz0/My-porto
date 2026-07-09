import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/dist/ScrollTrigger"
import React from "react"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

export interface FooterAnimatorRefs {
  footer: HTMLDivElement | null
  card: HTMLDivElement | null
  line1: HTMLSpanElement | null
  line2: HTMLSpanElement | null
  desc: HTMLParagraphElement | null
  button: HTMLDivElement | null
  social: HTMLDivElement | null
  status: HTMLDivElement | null
  bottom: HTMLDivElement | null
}

export class FooterAnimator {
  private refs: FooterAnimatorRefs
  private ctx: gsap.Context | null = null

  constructor(refs: FooterAnimatorRefs) {
    this.refs = refs
  }

  public init(): void {
    if (!this.refs.footer || !this.refs.card) return

    this.ctx = gsap.context(() => {
      // Card entrance
      gsap.set(this.refs.card, { opacity: 0, y: 60, scale: 0.95 })
      gsap.to(this.refs.card, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: this.refs.card,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      })

      // Text timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: this.refs.card,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      })

      gsap.set(this.refs.line1, { y: 60, opacity: 0 })
      gsap.set(this.refs.line2, { y: 60, opacity: 0 })
      gsap.set(this.refs.desc, { y: 30, opacity: 0 })
      gsap.set(this.refs.button, { y: 20, opacity: 0 })

      tl.to(this.refs.line1, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" })
        .to(this.refs.line2, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, "-=0.6")
        .to(this.refs.desc, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }, "-=0.4")
        .to(this.refs.button, { y: 0, opacity: 1, duration: 0.6, ease: "back.out(1.7)" }, "-=0.3")

      // Social buttons
      if (this.refs.social?.children) {
        gsap.set(Array.from(this.refs.social.children), { scale: 0.5, opacity: 0 })
        gsap.to(Array.from(this.refs.social.children), {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: this.refs.social,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        })
      }

      // Status badge
      if (this.refs.status) {
        gsap.set(this.refs.status, { scale: 0, opacity: 0 })
        gsap.to(this.refs.status, {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: this.refs.status,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        })
      }

      // Bottom copyright
      if (this.refs.bottom) {
        gsap.set(this.refs.bottom, { y: 20, opacity: 0 })
        gsap.to(this.refs.bottom, {
          y: 0,
          opacity: 1,
          duration: 0.6,
          delay: 0.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: this.refs.bottom,
            start: "top 95%",
            toggleActions: "play none none reverse",
          },
        })
      }
    }, this.refs.footer)
  }

  public revert(): void {
    if (this.ctx) {
      this.ctx.revert()
    }
  }

  /* ════ Static Helpers for Magnetic Movement & Counters ════ */

  public static handleMagneticMove(
    button: HTMLElement | null,
    icon: HTMLElement | null,
    e: React.MouseEvent<HTMLElement>
  ): void {
    if (!button || !icon) return
    const rect = button.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    gsap.to(button, { x: x * 0.3, y: y * 0.3, duration: 0.3, ease: "power2.out" })
    gsap.to(icon, { x: x * 0.1, y: y * 0.1, duration: 0.3, ease: "power2.out" })
  }

  public static handleMagneticLeave(
    button: HTMLElement | null,
    icon: HTMLElement | null
  ): void {
    if (!button || !icon) return
    gsap.to(button, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" })
    gsap.to(icon, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" })
  }

  public static animateYearCounter(
    el: HTMLElement | null,
    startYear: number,
    endYear: number,
    onComplete: (yr: number) => void
  ): gsap.Context | null {
    if (!el) return null
    el.textContent = startYear.toString()
    if (startYear === endYear) {
      el.textContent = endYear.toString()
      return null
    }

    const obj = { val: startYear }
    return gsap.context(() => {
      gsap.to(obj, {
        val: endYear,
        duration: 0.8,
        ease: "power2.out",
        onUpdate: () => {
          el.textContent = Math.round(obj.val).toString()
        },
        onComplete: () => {
          onComplete(endYear)
        },
      })
    })
  }
}
