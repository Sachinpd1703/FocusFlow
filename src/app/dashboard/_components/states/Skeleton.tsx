// src/app/dashboard/_components/states/Skeleton.tsx
import clsx from "clsx"

type Props = {
  className?: string
}

export default function Skeleton({ className }: Props) {
  return (
    <div
      className={clsx(
        "animate-pulse rounded-lg bg-neutral-200",
        className
      )}
    />
  )
}