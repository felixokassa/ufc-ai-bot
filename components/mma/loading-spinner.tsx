"use client"

import { memo } from "react"

interface SpinnerProps {
  size?: "sm" | "md" | "lg"
  label?: string
}

const sizeMap = {
  sm: "w-4 h-4 border-[1.5px]",
  md: "w-8 h-8 border-2",
  lg: "w-12 h-12 border-[3px]",
}

export const LoadingSpinner = memo(function LoadingSpinner({
  size = "md",
  label,
}: SpinnerProps) {
  return (
    <div
      className="flex flex-col items-center justify-center gap-3 py-8"
      role="status"
      aria-label={label || "Loading"}
    >
      <div
        className={`${sizeMap[size]} rounded-full border-muted-foreground/20 border-t-primary animate-spin`}
      />
      {label && (
        <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest">
          {label}
        </p>
      )}
      <span className="sr-only">{label || "Loading"}</span>
    </div>
  )
})
