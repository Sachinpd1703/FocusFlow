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
        "inline-flex items-center justify-center rounded-lg text-sm font-medium transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2",
        {
          // Primary
          "bg-indigo-600 text-white hover:bg-indigo-700":
            variant === "primary",

          // Secondary
          "bg-neutral-100 text-neutral-900 hover:bg-neutral-200":
            variant === "secondary",

          // Ghost
          "text-neutral-700 hover:bg-neutral-100":
            variant === "ghost",
        },
        "px-4 py-2",
        className
      )}
      {...props}
    />
  )
}