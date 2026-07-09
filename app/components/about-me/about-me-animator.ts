import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/dist/ScrollTrigger"

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

export interface AboutMeAnimatorRefs {
  section: HTMLElement | null
  header: HTMLElement | null
  headerWords: HTMLElement | null
  bio: HTMLElement | null
  skills: HTMLElement | null
  swotCards: (HTMLElement | null)[]
  swotItems: (HTMLElement | null)[][]
}

export class AboutMeAnimator {
  private refs: AboutMeAnimatorRefs
  private ctx: gsap.Context | null = null

  constructor(refs: AboutMeAnimatorRefs) {
    this.refs = refs
  }

  public init() {
    if (!this.refs.section) return

    this.ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      /* ════ DESKTOP ════ */
      mm.add("(min-width: 768px)", () => {
        this.animateHeader()
        this.animateHeaderWords()
        this.animateBio()
        this.animateSkills()
        this.animateSwotCards()
        this.animateSwotItems()
      })
    }, this.refs.section)
  }

  public revert() {
    if (this.ctx) {
      this.ctx.revert()
    }
  }

  private animateHeader() {
    if (this.refs.header) {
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
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        })
      }
    }
  }

  private animateHeaderWords() {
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
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        })
      }
    }
  }

  private animateBio() {
    if (this.refs.bio) {
      gsap.set(this.refs.bio, {
        opacity: 0,
        clipPath: "inset(0 100% 0 0)",
      })
      gsap.to(this.refs.bio, {
        opacity: 1,
        clipPath: "inset(0 0% 0 0)",
        duration: 1,
        ease: "power3.inOut",
        scrollTrigger: {
          trigger: this.refs.bio,
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      })
    }
  }

  private animateSkills() {
    if (this.refs.skills) {
      const cards = this.refs.skills.querySelectorAll(".skill-card")
      if (cards.length === 0) return
      gsap.set(cards, { opacity: 0, y: 30, scale: 0.9, rotateY: -15 })
      gsap.to(cards, {
        opacity: 1,
        y: 0,
        scale: 1,
        rotateY: 0,
        stagger: 0.06,
        duration: 0.6,
        ease: "back.out(1.4)",
        scrollTrigger: {
          trigger: this.refs.skills,
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      })
    }
  }

  private animateSwotCards() {
    this.refs.swotCards.forEach((el, idx) => {
      if (!el) return
      gsap.set(el, {
        opacity: 0,
        x: idx % 2 === 0 ? -40 : 40,
        rotateY: idx % 2 === 0 ? 8 : -8,
      })
      gsap.to(el, {
        opacity: 1,
        x: 0,
        rotateY: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 90%",
          toggleActions: "play none none reverse",
        },
      })
    })
  }

  private animateSwotItems() {
    this.refs.swotItems.forEach((items, cardIdx) => {
      const card = this.refs.swotCards[cardIdx]
      if (!card || !items || items.length === 0) return
      const validItems = items.filter(Boolean)
      if (validItems.length === 0) return

      gsap.set(validItems, { opacity: 0, x: -20 })
      gsap.to(validItems, {
        opacity: 1,
        x: 0,
        stagger: 0.08,
        duration: 0.4,
        delay: 0.3,
        ease: "power2.out",
        scrollTrigger: {
          trigger: card,
          start: "top 90%",
          toggleActions: "play none none reverse",
        },
      })
    })
  }
}
