import { Code, Globe, Layout, Monitor } from "lucide-react"

export class WebProjectsConfig {
  static get accents() {
    return ["cyan", "purple", "mixed"] as const;
  }

  static get accentGradient() {
    return {
      cyan: "from-[var(--accent-tint)] to-transparent",
      purple: "from-[var(--accent-tint)] to-transparent",
      mixed: "from-[var(--accent-tint)] to-transparent",
    }
  }

  static get borderHover() {
    return {
      cyan: "hover:border-[var(--accent)]",
      purple: "hover:border-[var(--accent)]",
      mixed: "hover:border-[var(--accent)]",
    }
  }

  static get iconBg() {
    return {
      cyan: "from-[var(--rule)]/30 to-transparent",
      purple: "from-[var(--accent-tint)] to-transparent",
      mixed: "from-[var(--rule)]/30 to-transparent",
    }
  }

  static getIcon(index: number) {
    switch (index % 4) {
      case 0: return <Code className="w-5 h-5 text-[var(--ink)]" />;
      case 1: return <Globe className="w-5 h-5 text-[var(--ink)]" />;
      case 2: return <Monitor className="w-5 h-5 text-[var(--ink)]" />;
      default: return <Layout className="w-5 h-5 text-[var(--ink)]" />;
    }
  }
}
