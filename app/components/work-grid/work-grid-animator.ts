import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/dist/ScrollTrigger"
import { type MouseEvent } from "react"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

export interface WorkGridAnimatorRefs {
  section: HTMLDivElement | null
  header: HTMLDivElement | null
  headerWords: HTMLHeadingElement | null
  timelineTrack: HTMLDivElement | null
  progressLine: HTMLDivElement | null
  dots: (HTMLDivElement | null)[]
}

export class WorkGridAnimator {
  private refs: WorkGridAnimatorRefs
  private ctx: gsap.Context | null = null

  constructor(refs: WorkGridAnimatorRefs) {
    this.refs = refs
  }

  public initHeaderAnimations(): void {
    if (!this.refs.header) return

    const label = this.refs.header.querySelector("span")
    if (label) {
      gsap.set(label, { opacity: 0, x: -30 })
      gsap.to(label, {
        opacity: 1,
        x: 0,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: this.refs.header,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      })
    }

    if (this.refs.headerWords) {
      const words = this.refs.headerWords.querySelectorAll(".word-reveal")
      if (words.length > 0) {
        gsap.set(words, { opacity: 0, y: 40, rotateX: -30 })
        gsap.to(words, {
          opacity: 1,
          y: 0,
          rotateX: 0,
          stagger: 0.08,
          duration: 0.7,
          ease: "back.out(1.4)",
          scrollTrigger: {
            trigger: this.refs.header,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        })
      }
    }
  }

  public initTrackAnimations(): gsap.Context | null {
    const track = this.refs.timelineTrack
    const progress = this.refs.progressLine
    if (!track || !progress) return null

    this.ctx = gsap.context(() => {
      gsap.set(progress, { scaleY: 0, transformOrigin: "top center" })

      gsap.to(progress, {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: track,
          start: "top 70%",
          end: "bottom 30%",
          scrub: 0.3,
        },
      })

      this.refs.dots.forEach((dot) => {
        if (!dot) return
        gsap.to(dot, {
          scale: 1.4,
          borderColor: "rgba(6,182,212,1)",
          backgroundColor: "rgba(6,182,212,0.35)",
          boxShadow: "0 0 12px 3px rgba(6,182,212,0.45), 0 0 0 3px #030303",
          duration: 0.4,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: dot,
            start: "top 72%",
            end: "top 50%",
            scrub: false,
            toggleActions: "play none none reverse",
          },
        })
      })

      const cards = track.querySelectorAll(".shimmer-on-enter")
      cards.forEach((card) => {
        ScrollTrigger.create({
          trigger: card,
          start: "top 80%",
          onEnter: () => card.classList.add("shimmer-active"),
          onLeaveBack: () => card.classList.remove("shimmer-active"),
        })
      })
    }, track)

    return this.ctx
  }

  public revert(): void {
    if (this.ctx) {
      this.ctx.revert()
    }
  }

  /* ════ Card Animations (Static Helpers) ════ */

  public static animateCardIn(card: HTMLDivElement | null, index: number): void {
    if (!card) return

    gsap.set(card, {
      opacity: 0,
      clipPath: "inset(0 100% 0 0)",
    })

    gsap.to(card, {
      opacity: 1,
      clipPath: "inset(0 0% 0 0)",
      duration: 0.9,
      delay: index * 0.05,
      ease: "power3.inOut",
      scrollTrigger: {
        trigger: card,
        start: "top 85%",
        end: "top 55%",
        toggleActions: "play none none reverse",
      },
    })
  }

  public static killCardTriggers(card: HTMLDivElement | null): void {
    if (!card) return
    ScrollTrigger.getAll()
      .filter((trigger) => trigger.vars.trigger === card)
      .forEach((trigger) => trigger.kill())
  }

  public static handleMouseMove(card: HTMLDivElement | null, event: MouseEvent<HTMLDivElement>): void {
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = event.clientX - rect.left - rect.width / 2
    const y = event.clientY - rect.top - rect.height / 2

    gsap.to(card, {
      rotateY: x * 0.015,
      rotateX: -y * 0.015,
      duration: 0.4,
      ease: "power2.out",
    })
  }

  public static handleMouseLeave(card: HTMLDivElement | null): void {
    if (!card) return
    gsap.to(card, {
      rotateY: 0,
      rotateX: 0,
      y: 0,
      duration: 0.6,
      ease: "elastic.out(1, 0.5)",
    })
  }

  public static handleMouseEnter(card: HTMLDivElement | null): void {
    if (!card) return
    gsap.to(card, { y: -6, duration: 0.3, ease: "power2.out" })
  }
}
