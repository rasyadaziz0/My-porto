"use client"

import { useEffect, useState } from "react"
import { useIsMobile } from "@/app/hooks/use-mobile"
import { Cursor } from "@/app/components/shared/cursor"

export function GlobalCursor() {
  const isMobile = useIsMobile()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    if (typeof document !== "undefined" && !isMobile && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      document.body.classList.add("custom-cursor-active")
    }
    return () => {
      if (typeof document !== "undefined") {
        document.body.classList.remove("custom-cursor-active")
      }
    }
  }, [isMobile])

  if (!mounted || isMobile) {
    return null
  }

  return <Cursor />
}
