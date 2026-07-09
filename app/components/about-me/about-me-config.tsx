import {
  Code2,
  BrainCircuit,
  Palette,
  Camera,
  Users,
  Zap,
  TrendingUp,
  Shield,
} from "lucide-react"

export class AboutMeConfig {
  static get skillIcons(): Record<string, React.ReactNode> {
    return {
      web: <Code2 className="w-5 h-5" />,
      ai: <BrainCircuit className="w-5 h-5" />,
      ui: <Palette className="w-5 h-5" />,
      media: <Camera className="w-5 h-5" />,
      leadership: <Users className="w-5 h-5" />,
    }
  }

  static matchSkillIcon(skill: string): React.ReactNode {
    const s = skill.toLowerCase()
    if (s.includes("web") || s.includes("react") || s.includes("javascript")) return this.skillIcons.web
    if (s.includes("ai") || s.includes("automation") || s.includes("langchain")) return this.skillIcons.ai
    if (s.includes("ui") || s.includes("ux") || s.includes("design")) return this.skillIcons.ui
    if (s.includes("media") || s.includes("video") || s.includes("photo")) return this.skillIcons.media
    if (s.includes("leader") || s.includes("team") || s.includes("management"))
      return this.skillIcons.leadership
    return <Zap className="w-5 h-5" />
  }

  static get swotConfig() {
    return {
      strengths: {
        icon: <Shield className="w-4 h-4 text-[var(--signal)]" />,
        gradient: "from-[var(--signal-tint)] to-transparent",
        borderHover: "hover:border-[var(--signal)]",
        dotColor: "bg-[var(--signal)]",
        textColor: "text-[var(--signal)] font-mono",
      },
      opportunities: {
        icon: <TrendingUp className="w-4 h-4 text-[var(--paper-ink)]" />,
        gradient: "from-[var(--grid-line)]/40 to-transparent",
        borderHover: "hover:border-[var(--signal)]",
        dotColor: "bg-[var(--paper-ink)]",
        textColor: "text-[var(--paper-ink)] font-mono",
      },
    }
  }
}
