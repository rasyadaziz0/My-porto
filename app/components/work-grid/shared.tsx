"use client"

import type { ReactNode } from "react"
import { Award, Briefcase, MessageSquare, Video } from "lucide-react"

import { useLanguage } from "../../lib/LanguageContext"

export interface TimelineItem {
  title: string
  subtitle: string
  period: string
  description: string
  icon: ReactNode
  tags: string[]
  accentColor: "cyan" | "purple" | "mixed"
  category: "experience" | "achievement"
}

export function useWorkGridData() {
  const { t, lang } = useLanguage()

  const timelineItems: TimelineItem[] = [
    ...t.cvData.experiences.map((exp, idx) => {
      const isVideo =
        exp.role.toLowerCase().includes("video") || exp.role.toLowerCase().includes("media")

      return {
        title: exp.company,
        subtitle: exp.role,
        period: exp.period,
        description:
          exp.responsibilities[0] +
          (exp.responsibilities.length > 1 ? ` ${exp.responsibilities[1]}` : ""),
        icon: isVideo ? <Video className="w-5 h-5" /> : <Briefcase className="w-5 h-5" />,
        tags: [exp.role.split(" ")[0], t.work.expTab],
        accentColor: (idx % 2 === 0 ? "purple" : "mixed") as "purple" | "mixed",
        category: "experience" as const,
      }
    }),
    ...t.cvData.achievements.map((achiev) => {
      const isUIUX = achiev.title.toLowerCase().includes("ui/ux")

      return {
        title: achiev.title,
        subtitle: achiev.date,
        period: achiev.date,
        description: achiev.description
          ? achiev.description.join(" ")
          : lang === "en"
            ? "Achievement unlocked."
            : "Pencapaian berhasil diraih.",
        icon: isUIUX ? <MessageSquare className="w-5 h-5" /> : <Award className="w-5 h-5" />,
        tags: [t.work.achTab, achiev.date.split(" ").pop() || "2023"],
        accentColor: "cyan" as const,
        category: "achievement" as const,
      }
    }),
  ]

  const titlePrefixWords = t.work.titlePrefix.split(" ").filter(Boolean)
  const titleHighlightWords = t.work.titleHighlight.split(" ").filter(Boolean)

  return { t, lang, timelineItems, titlePrefixWords, titleHighlightWords }
}
