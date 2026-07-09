export interface NavLinkItem {
  label: string
  href: string
  sectionId: string
}

export class HeaderConfig {
  public static readonly NAV_LINKS: NavLinkItem[] = [
    { label: "About", href: "#about-me", sectionId: "about-me" },
    { label: "Work", href: "#work", sectionId: "work" },
    { label: "Tech", href: "#tech", sectionId: "tech" },
    { label: "Projects", href: "#web-projects", sectionId: "web-projects" },
    { label: "Contact", href: "#contact", sectionId: "contact" },
  ]

  public static readonly OBSERVER_OPTIONS = {
    threshold: 0.1,
    rootMargin: "-10% 0px -40% 0px",
  }

  public static readonly SCROLL_HIDE_THRESHOLD = 150
  public static readonly MIN_BLUR = 20
  public static readonly MAX_BLUR = 30

  public static calculateBlur(scrollY: number): number {
    return Math.min(this.MIN_BLUR + scrollY * 0.01, this.MAX_BLUR)
  }
}
