import Link from "next/link"
import React from "react"
import { cn } from "../../lib/utils"

interface ActionButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string
  variant?: "gradient" | "glass"
  children: React.ReactNode
  icon?: React.ReactNode
  asLink?: boolean // If true, uses Next.js Link instead of a tag
  target?: string
}

export const ActionButton = React.forwardRef<HTMLAnchorElement, ActionButtonProps>(({
  href,
  variant = "gradient",
  children,
  icon,
  asLink = false,
  className,
  target,
  ...props
}, ref) => {
  const baseClasses = "inline-flex items-center justify-center gap-2 px-6 py-3 rounded font-mono text-xs tracking-widest uppercase transition-all duration-300 whitespace-nowrap outline-none border"

  const variants = {
    gradient: "text-[var(--paper-ink)] bg-[var(--signal)] border-[var(--signal)] hover:bg-transparent hover:text-[var(--signal)] shadow-[0_0_15px_rgba(255,106,61,0.4)]",
    glass: "text-[var(--paper-ink)] bg-[var(--blueprint)] border-[var(--grid-line)] hover:border-[var(--signal)] hover:text-[var(--signal)]",
  }

  const combinedClasses = cn(baseClasses, variants[variant], className)

  const content = (
    <>
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </>
  )

  if (asLink) {
    return (
      <Link ref={ref as any} href={href} target={target} className={combinedClasses} {...(props as any)}>
        {content}
      </Link>
    )
  }

  return (
    <a ref={ref} href={href} target={target} className={combinedClasses} {...props}>
      {content}
    </a>
  )
})
ActionButton.displayName = "ActionButton"
