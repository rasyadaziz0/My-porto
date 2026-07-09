"use client"

import { motion } from "framer-motion"
import { ExternalLink, Github } from "lucide-react"
import type { WebProject } from "../../lib/data"
import { ActionButton } from "../shared/action-button"
import type { ProjectLabels } from "./project-detail-config"

export function ProjectDetailOverview({
  project,
  projectDescription,
  labels,
}: {
  project: WebProject
  projectDescription: string
  labels: ProjectLabels
}) {
  return (
    <motion.section
      initial={{ opacity: 0, x: 18 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.45, delay: 0.05 }}
      className="blueprint-panel relative rounded p-6 sm:p-8 border border-[var(--grid-line)] shadow-2xl"
    >
      <div className="crosshair top-2 left-2">+</div>
      <div className="crosshair top-2 right-2">+</div>
      <div className="crosshair bottom-2 left-2">+</div>
      <div className="crosshair bottom-2 right-2">+</div>

      <div className="dimension-tag mb-3 bg-[var(--blueprint)] px-2">[SECTION // TECHNICAL OVERVIEW]</div>
      <p className="mt-4 border-l-2 border-[var(--signal)] pl-4 sm:pl-5 font-sans text-[15px] sm:text-lg leading-relaxed sm:leading-8 text-[var(--paper-ink)] font-normal">
        {projectDescription}
      </p>

      <div className="mt-8 border-t border-[var(--grid-line)] pt-4">
        <div className="leader-line mb-2 sm:mb-3">[TECH STACK SPECIFICATIONS]</div>
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((item, i) => (
            <span
              key={item}
              className="rounded border border-[var(--grid-line)] bg-[var(--panel-bg)]/80 px-3 py-1 text-xs font-mono text-[var(--paper-ink)] transition-all duration-300 hover:border-[var(--signal)] hover:text-[var(--signal)] flex items-center"
            >
              <span className="marker font-semibold text-[var(--signal)] mr-1.5 font-mono">[{i + 1}]</span>
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-8 pt-4 border-t border-[var(--grid-line)] flex flex-wrap gap-3">
        {project.github ? (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 font-mono text-xs sm:text-sm tracking-wider uppercase text-[var(--paper-ink)] bg-[var(--signal)] border border-[var(--signal)] rounded hover:bg-transparent hover:text-[var(--signal)] transition-all duration-300 flex items-center gap-2 shadow-md"
          >
            <Github className="h-4 w-4" />
            <span>{labels.github}</span>
          </a>
        ) : (
          <span className="inline-flex items-center gap-2 rounded border border-[var(--grid-line)] bg-[var(--panel-bg)]/40 px-5 py-2.5 font-mono text-xs text-[var(--steel)]">
            <Github className="h-4 w-4" />
            {labels.githubMissing}
          </span>
        )}

        {project.link ? (
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 font-mono text-xs sm:text-sm tracking-wider uppercase text-[var(--steel)] border border-[var(--grid-line)] rounded hover:border-[var(--signal)] hover:text-[var(--paper-ink)] transition-all duration-300 flex items-center gap-2"
          >
            <ExternalLink className="h-4 w-4" />
            <span>{labels.visitWebsite}</span>
          </a>
        ) : (
          <span className="inline-flex items-center gap-2 rounded border border-[var(--grid-line)] bg-[var(--panel-bg)]/40 px-5 py-2.5 font-mono text-xs text-[var(--steel)]">
            <ExternalLink className="h-4 w-4" />
            {labels.websiteMissing}
          </span>
        )}
      </div>
    </motion.section>
  )
}
