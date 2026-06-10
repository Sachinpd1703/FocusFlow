// src/app/dashboard/_components/ui/Card.tsx

import { ReactNode, HTMLAttributes } from "react"
import clsx from "clsx"

type Props = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode
}

export default function Card({
  children,
  className,
  ...props
}: Props) {
  return (
    <div
      className={clsx(
        "bg-white rounded-xl border border-neutral-200 shadow-sm",
        "p-6",
        "transition-all duration-300 ease-out",
        "hover:shadow-lg hover:border-neutral-300 hover:scale-101",
        "cursor-pointer",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}