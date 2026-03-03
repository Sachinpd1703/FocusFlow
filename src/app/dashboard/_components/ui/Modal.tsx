// src/app/dashboard/_components/ui/Modal.tsx
"use client"

import { ReactNode, useEffect } from "react"
import { createPortal } from "react-dom"
import clsx from "clsx"

type Props = {
  open: boolean
  onClose: () => void
  children: ReactNode
}

export default function Modal({ open, onClose, children }: Props) {
  // Prevent background scroll
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }

    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  if (!open) return null

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div
        className={clsx(
          "relative z-10 w-full max-w-lg mx-4",
          "bg-white rounded-2xl shadow-xl border border-neutral-200",
          "p-6"
        )}
      >
        {children}
      </div>
    </div>,
    document.body
  )
}