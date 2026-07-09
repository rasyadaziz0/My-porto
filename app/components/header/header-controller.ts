import { HeaderConfig } from "./header-config"

export class HeaderController {
  private activeSections: Set<string> = new Set()
  private observer: IntersectionObserver | null = null
  private onActiveSectionChange: (sectionId: string) => void

  constructor(onActiveSectionChange: (sectionId: string) => void) {
    this.onActiveSectionChange = onActiveSectionChange
  }

  public initObserver(): void {
    const sectionIds = ["about", ...HeaderConfig.NAV_LINKS.map((link) => link.sectionId)]

    this.observer = new IntersectionObserver((entries) => {
      let hasChanges = false
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          this.activeSections.add(entry.target.id)
          hasChanges = true
        } else {
          if (this.activeSections.has(entry.target.id)) {
            this.activeSections.delete(entry.target.id)
            hasChanges = true
          }
        }
      })

      if (hasChanges && this.activeSections.size > 0) {
        let found = false
        for (const id of sectionIds) {
          if (this.activeSections.has(id)) {
            this.onActiveSectionChange(id === "about" ? "" : id)
            found = true
            break
          }
        }
        if (!found) {
          this.onActiveSectionChange("")
        }
      } else if (hasChanges && this.activeSections.size === 0) {
        this.onActiveSectionChange("")
      }
    }, HeaderConfig.OBSERVER_OPTIONS)

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) this.observer?.observe(el)
    })
  }

  public disconnect(): void {
    if (this.observer) {
      this.observer.disconnect()
      this.observer = null
    }
  }

  public static handleScrollChange(
    latest: number,
    previous: number,
    setHidden: (updater: (prev: boolean) => boolean) => void,
    setBlurIntensity: (updater: (prev: number) => number) => void
  ): void {
    const shouldHide = latest > previous && latest > HeaderConfig.SCROLL_HIDE_THRESHOLD
    setHidden((prev) => (prev !== shouldHide ? shouldHide : prev))

    const newBlur = HeaderConfig.calculateBlur(latest)
    setBlurIntensity((prev) => (prev !== newBlur ? newBlur : prev))
  }
}
