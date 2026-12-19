import type { ReactNode } from "react"

import { FieldDescription, FieldLabel } from "@/components/ui/field"
import { cn } from "@/lib/utils"

export type SettingsRowProps = {
  label?: ReactNode
  description?: ReactNode
  htmlFor?: string
  inlineOnMobile?: boolean
  children: ReactNode
}

export function SettingsRow({
  label,
  description,
  htmlFor,
  inlineOnMobile = false,
  children,
}: SettingsRowProps) {
  return (
    <div
      className={cn(
        "grid gap-3 py-5 md:grid-cols-[minmax(0,1fr)_18rem] md:items-center md:gap-8",
        inlineOnMobile && "grid-cols-[minmax(0,1fr)_auto] items-center",
      )}
    >
      {label || description ? (
        <div className="min-w-0 space-y-1">
          {label && <FieldLabel htmlFor={htmlFor}>{label}</FieldLabel>}
          {description && <FieldDescription>{description}</FieldDescription>}
        </div>
      ) : (
        <div className="hidden md:block" />
      )}
      <div className="min-w-0 md:w-full">{children}</div>
    </div>
  )
}
