import { type TimelineItem } from "./shared"

export class WorkGridConfig {
  public static readonly accentGradient: Record<string, string> = {
    cyan: "from-[var(--signal-tint)] to-transparent",
    purple: "from-[var(--signal-tint)] to-transparent",
    mixed: "from-[var(--signal-tint)] to-transparent",
  }

  public static readonly borderHover: Record<string, string> = {
    cyan: "hover:border-[var(--signal)]",
    purple: "hover:border-[var(--signal)]",
    mixed: "hover:border-[var(--signal)]",
  }

  public static readonly iconBg: Record<string, string> = {
    cyan: "from-[var(--grid-line)]/40 to-transparent",
    purple: "from-[var(--signal-tint)] to-transparent",
    mixed: "from-[var(--grid-line)]/40 to-transparent",
  }

  public static getCategoryBadge(item: TimelineItem, lang: string) {
    if (item.category === "experience") {
      return {
        text: item.tags.find((tag) => tag !== item.period) || (lang === "en" ? "Experience" : "Pengalaman"),
        className: "text-[var(--signal)] border-[var(--signal)]/40 bg-[var(--signal)]/10 font-mono",
      }
    }
    return {
      text: item.tags.find((tag) => tag !== item.period) || (lang === "en" ? "Achievement" : "Pencapaian"),
      className: "text-[var(--paper-ink)] border-[var(--grid-line)] bg-[var(--blueprint)] font-mono",
    }
  }

  public static getBottomBarGradient(accentColor: string): string {
    return "bg-[var(--signal)]"
  }
}
