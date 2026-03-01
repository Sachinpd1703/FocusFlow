// src/app/dashboard/_components/ui/Input.tsx

import { InputHTMLAttributes } from "react"
import clsx from "clsx"

type Props = InputHTMLAttributes<HTMLInputElement>

export default function Input({ className, ...props }: Props) {
  return (
    <input
      className={clsx(
        "w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-900",
        "placeholder:text-neutral-400",
        "focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent",
        "transition",
        className
      )}
      {...props}
    />
  )
}