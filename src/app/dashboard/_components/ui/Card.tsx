// src/app/dashboard/_components/ui/Card.tsx

import { ReactNode } from "react"
import clsx from "clsx"

type Props = {
  children: ReactNode
  className?: string
}

export default function Card({ children, className }: Props) {
  return (
    <div
      className={clsx(
        "bg-white rounded-xl border border-neutral-200 shadow-sm",
        "p-6",
        className
      )}
    >
      {children}
    </div>
  )
}