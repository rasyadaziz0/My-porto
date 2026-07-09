import { gsap } from "gsap"

export class HeroAnimator {
  static animateBlueprintEntrance(
    containerRef: HTMLElement,
    titleBlockRef: HTMLElement,
    contentRef: HTMLElement
  ) {
    const ctx = gsap.context(() => {
      // Title block drawing effect from right/bottom
      gsap.from(titleBlockRef, {
        y: -30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      })

      // Main content precision reveal
      gsap.from(contentRef.querySelectorAll(".cad-element"), {
        x: -25,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        delay: 0.2,
        ease: "power2.out",
      })

      // Crosshairs pulse
      gsap.fromTo(
        containerRef.querySelectorAll(".crosshair"),
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 0.8, duration: 0.5, stagger: 0.08, delay: 0.5, ease: "back.out(1.7)" }
      )
    }, containerRef)

    return ctx
  }

  static animateLanyard(wrapperRef: HTMLElement) {
    const mm = gsap.matchMedia()

    mm.add("(min-width: 768px)", () => {
      gsap.set(wrapperRef, {
        y: -120,
        opacity: 0,
        scale: 0.85,
        rotateX: 15,
      })
      gsap.to(wrapperRef, {
        y: 0,
        opacity: 1,
        scale: 1,
        rotateX: 0,
        duration: 1.6,
        delay: 0.8,
        ease: "elastic.out(1, 0.75)",
      })
    })

    return mm
  }
}
