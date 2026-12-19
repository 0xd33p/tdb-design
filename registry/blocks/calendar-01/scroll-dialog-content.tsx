import type { ComponentProps } from "react"

import { DialogContent } from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"

export function ScrollDialogContent({
  className,
  children,
  ...props
}: ComponentProps<typeof DialogContent>) {
  return (
    <DialogContent className={cn("gap-0 p-0", className)} {...props}>
      <ScrollArea className="[&>[data-slot=scroll-area-viewport]]:max-h-[calc(100dvh-2rem)]">
        <div className="grid gap-4 p-6">{children}</div>
      </ScrollArea>
    </DialogContent>
  )
}
