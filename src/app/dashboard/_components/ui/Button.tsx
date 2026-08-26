// src/app/dashboard/_components/ui/Button.tsx

import { ButtonHTMLAttributes } from "react"
import clsx from "clsx"

type Variant = "primary" | "secondary" | "ghost"

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
}

export default function Button({
  variant = "primary",
  className,
  ...props
}: Props) {
  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center rounded-xl text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#5B4BFF] focus:ring-offset-2 hover:scale-[1.02] active:scale-[0.98]",
        {
          // Primary
          "bg-gradient-to-r from-[#5B4BFF] to-[#7C3AED] text-white hover:shadow-lg hover:shadow-[#5B4BFF]/25":
            variant === "primary",

          // Secondary
          "bg-neutral-100 text-[#17203A] hover:bg-neutral-200 hover:shadow-sm":
            variant === "secondary",

          // Ghost
          "text-slate-600 hover:bg-neutral-50 hover:shadow-sm":
            variant === "ghost",
        },
        "px-4 py-2.5",
        className
      )}
      {...props}
    />
  )
}