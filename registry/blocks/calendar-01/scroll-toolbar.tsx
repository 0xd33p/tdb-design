import type { ReactNode } from "react"

interface ScrollToolbarProps {
  children: ReactNode
  trailing: ReactNode
}

export function ScrollToolbar({ children, trailing }: ScrollToolbarProps) {
  return (
    <div className="flex min-w-0 flex-col gap-2 md:flex-row md:items-center">
      <div className="relative min-w-0 md:flex-1">
        <div className="flex items-center gap-2 overflow-x-auto pr-6 whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {children}
        </div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-r from-transparent to-background" />
      </div>
      <div className="flex items-center justify-end gap-2">{trailing}</div>
    </div>
  )
}
