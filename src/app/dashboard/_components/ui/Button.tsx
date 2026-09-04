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
        "inline-flex items-center justify-center rounded-xl text-sm font-bold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-amber-600 focus:ring-offset-2 hover:scale-[1.02] active:scale-[0.98]",
        {
          // Primary
          "bg-gradient-to-r from-[#9E6524] to-[#754415] text-white shadow-md shadow-amber-900/15 hover:from-[#8B561D] hover:to-[#64380E] hover:shadow-lg":
            variant === "primary",

          // Secondary
          "bg-[#F5EAD9] text-[#241C14] border border-amber-900/10 hover:bg-[#EADCC9] hover:shadow-xs":
            variant === "secondary",

          // Ghost
          "text-[#8C5217] hover:bg-[#F5EAD9]/60 hover:text-[#241C14]":
            variant === "ghost",
        },
        "px-4 py-2.5",
        className
      )}
      {...props}
    />
  )
}