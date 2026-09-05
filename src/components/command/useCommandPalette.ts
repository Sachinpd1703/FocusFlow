import { useState, useEffect, useCallback } from "react"

export function useCommandPalette() {
  const [isOpen, setIsOpen] = useState(false)

  const open = useCallback(() => setIsOpen(true), [])
  const close = useCallback(() => setIsOpen(false), [])
  const toggle = useCallback(() => setIsOpen((prev) => !prev), [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd+K on Mac, Ctrl+K on Windows/Linux
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        toggle()
      } else if (e.key === "Escape" && isOpen) {
        e.preventDefault()
        close()
      }
    }

    const handleCustomOpen = () => setIsOpen(true)

    window.addEventListener("keydown", handleKeyDown)
    window.addEventListener("open-command-palette", handleCustomOpen)

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      window.removeEventListener("open-command-palette", handleCustomOpen)
    };
  }, [isOpen, toggle, close])

  return {
    isOpen,
    open,
    close,
    toggle,
  }
}

export function triggerCommandPalette() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("open-command-palette"))
  }
}
