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
        "bg-white rounded-2xl border border-slate-100/80 shadow-sm",
        "p-6",
        "transition-all duration-300 ease-out",
        "hover:shadow-md hover:border-slate-200/50 hover:scale-[1.01]",
        "cursor-pointer",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}