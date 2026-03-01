// src/app/dashboard/_components/states/EmptyState.tsx
import { ReactNode } from "react"
import Button from "../ui/Button"

type Props = {
  icon?: ReactNode
  title: string
  description?: string
  actionLabel?: string
  onAction?: () => void
}

export default function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
}: Props) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-24 px-6">
      
      {/* Icon */}
      {icon && (
        <div className="mb-6 text-neutral-400">
          {icon}
        </div>
      )}

      {/* Title */}
      <h2 className="text-lg font-semibold text-neutral-900 mb-2">
        {title}
      </h2>

      {/* Description */}
      {description && (
        <p className="text-sm text-neutral-500 max-w-md mb-6">
          {description}
        </p>
      )}

      {/* Action */}
      {actionLabel && onAction && (
        <Button onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  )
}