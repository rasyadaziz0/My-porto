import React from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/dist/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

export class WebProjectsClientAnimator {
  static animateHeader(
    sectionRef: HTMLElement,
    headerRef: HTMLElement,
    headerWordsRef: HTMLElement
  ) {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      mm.add("(min-width: 768px)", () => {
        const label = headerRef.querySelector("span")
        if (label) {
          gsap.set(label, { opacity: 0, x: -30 })
          gsap.to(label, {
            opacity: 1, x: 0, duration: 0.6, ease: "power3.out",
            scrollTrigger: { trigger: headerRef, start: "top 85%", toggleActions: "play none none reverse" },
          })
        }

        const words = headerWordsRef.querySelectorAll(".word-reveal")
        if (words.length > 0) {
          gsap.set(words, { opacity: 0, y: 40, rotateX: -30 })
          gsap.to(words, {
            opacity: 1, y: 0, rotateX: 0, stagger: 0.08, duration: 0.7, ease: "back.out(1.4)",
            scrollTrigger: { trigger: headerRef, start: "top 85%", toggleActions: "play none none reverse" },
          })
        }
      })

      mm.add("(max-width: 767px)", () => {
        gsap.set(headerRef, { opacity: 0, y: 20 })
        gsap.to(headerRef, {
          opacity: 1, y: 0, duration: 0.5, ease: "power2.out",
          scrollTrigger: { trigger: headerRef, start: "top 92%", toggleActions: "play none none none" },
        })
      })
    }, sectionRef)

    return ctx
  }
}

export class WebProjectCardAnimator {
  static animateEntrance(cardRef: HTMLElement, index: number) {
    const mm = gsap.matchMedia()
    mm.add("(min-width: 768px)", () => {
      const fromX = index % 2 === 0 ? -40 : 40

      gsap.set(cardRef, {
        opacity: 0,
        y: 60,
        x: fromX,
        rotateX: -8,
        scale: 0.95,
      })

      gsap.to(cardRef, {
        opacity: 1,
        y: 0,
        x: 0,
        rotateX: 0,
        scale: 1,
        duration: 0.9,
        delay: index * 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cardRef,
          start: "top 85%",
          end: "top 50%",
          toggleActions: "play none none reverse",
        },
      })

      ScrollTrigger.create({
        trigger: cardRef,
        start: "top 80%",
        onEnter: () => cardRef.classList.add("shimmer-active"),
        onLeaveBack: () => cardRef.classList.remove("shimmer-active"),
      })
    })

    mm.add("(max-width: 767px)", () => {
      gsap.set(cardRef, { opacity: 0, y: 40 })
      gsap.to(cardRef, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        delay: index * 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: cardRef,
          start: "top 92%",
          toggleActions: "play none none none",
        },
      })
    })

    return mm
  }

  static handleMouseMove(e: React.MouseEvent<HTMLDivElement>, cardRef: HTMLElement, contentRef: HTMLElement, iconRef: HTMLElement) {
    const rect = cardRef.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2

    gsap.to(cardRef, { rotateY: x * 0.02, rotateX: -y * 0.02, duration: 0.5, ease: "power2.out" })
    gsap.to(contentRef, { x: x * 0.02, y: y * 0.02, duration: 0.5, ease: "power2.out" })
    gsap.to(iconRef, { scale: 1.1, rotate: 5, duration: 0.3, ease: "back.out(1.7)" })
  }

  static handleMouseLeave(cardRef: HTMLElement, contentRef: HTMLElement, iconRef: HTMLElement) {
    gsap.to(cardRef, { rotateY: 0, rotateX: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.5)" })
    gsap.to(contentRef, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.5)" })
    gsap.to(iconRef, { scale: 1, rotate: 0, duration: 0.3, ease: "power2.out" })
  }

  static handleMouseEnter(cardRef: HTMLElement) {
    gsap.to(cardRef, { y: -8, duration: 0.3, ease: "power2.out" })
  }
}
