import React from "react"
import { Github, Linkedin, Instagram, MessageCircle } from "lucide-react"

export interface SocialLinkItem {
  icon: React.ReactNode
  href?: string
  getHref?: (lang: string, msg: string) => string
  label: string
}

export class FooterConfig {
  public static readonly EMAIL = "rasyadaziz0@gmail.com"

  public static getGmailHref(): string {
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${this.EMAIL}`
  }

  public static getMailtoHref(): string {
    return `mailto:${this.EMAIL}`
  }

  public static getSocialLinks(t: any): SocialLinkItem[] {
    return [
      {
        icon: <Github className="w-5 h-5" />,
        href: t.footer.socialLinks.github,
        label: "GitHub",
      },
      {
        icon: <Linkedin className="w-5 h-5" />,
        href: t.footer.socialLinks.linkedin,
        label: "LinkedIn",
      },
      {
        icon: <MessageCircle className="w-5 h-5" />,
        getHref: (lang: string, msg: string) =>
          `https://wa.me/6285163636425?text=${encodeURIComponent(msg)}`,
        label: "WhatsApp",
      },
      {
        icon: <Instagram className="w-5 h-5" />,
        href: t.footer.socialLinks.instagram,
        label: "Instagram",
      },
    ]
  }

  public static resolveHref(
    href?: string,
    getHref?: (lang: string, msg: string) => string,
    lang?: string,
    whatsappMessage?: string
  ): string {
    if (getHref && lang && whatsappMessage) {
      return getHref(lang, whatsappMessage)
    }
    return href || "#"
  }
}
