import { useState } from "react"
import {
  CalendarIcon,
  CalendarPlusIcon,
  EllipsisIcon,
  LinkIcon,
  RepeatIcon,
  SquarePlusIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { addDays, formatDueDate } from "../dates"

type IssueMoreMenuProps = {
  dueDate: Date | null
  recurring?: boolean
  triggerLabel?: string
  onDueDateChange: (date: Date | null) => void
  onRecurringChange?: (value: boolean) => void
  onAddSubIssue?: () => void
  onAddLink?: () => void
}

export function IssueMoreMenu({
  dueDate,
  recurring = false,
  triggerLabel = "More options",
  onDueDateChange,
  onRecurringChange,
  onAddSubIssue,
  onAddLink,
}: IssueMoreMenuProps) {
  const [customOpen, setCustomOpen] = useState(false)
  const [today] = useState(() => new Date())
  const tomorrow = addDays(today, 1)
  const nextWeek = addDays(today, 7)

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              type="button"
              variant="secondary"
              size="icon-sm"
              className="rounded-full"
              aria-label={triggerLabel}
            />
          }
        >
          <EllipsisIcon />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" sideOffset={6} className="w-56">
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <CalendarPlusIcon />
              Set due date
              <DropdownMenuShortcut className="tracking-normal">
                ⇧ D
              </DropdownMenuShortcut>
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent className="w-64">
              <div className="px-2 py-1.5 text-xs text-muted-foreground">
                Try: 24h, 7 days, Feb 9
              </div>
              <DropdownMenuItem onClick={() => setCustomOpen(true)}>
                <CalendarIcon />
                Custom...
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onDueDateChange(tomorrow)}>
                <CalendarIcon />
                Tomorrow
                <DropdownMenuShortcut className="tracking-normal">
                  {formatDueDate(tomorrow)}
                </DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onDueDateChange(nextWeek)}>
                <CalendarIcon />
                In one week
                <DropdownMenuShortcut className="tracking-normal">
                  {formatDueDate(nextWeek)}
                </DropdownMenuShortcut>
              </DropdownMenuItem>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
          {onRecurringChange ? (
            <DropdownMenuItem onClick={() => onRecurringChange(!recurring)}>
              <RepeatIcon />
              Make recurring...
            </DropdownMenuItem>
          ) : null}
          {onAddLink ? (
            <DropdownMenuItem onClick={onAddLink}>
              <LinkIcon />
              Add link...
              <DropdownMenuShortcut className="tracking-normal">
                Ctrl Alt L
              </DropdownMenuShortcut>
            </DropdownMenuItem>
          ) : null}
          {onAddSubIssue ? (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={onAddSubIssue}>
                <SquarePlusIcon />
                Add sub-issue
                <DropdownMenuShortcut className="tracking-normal">
                  Ctrl ⇧ O
                </DropdownMenuShortcut>
              </DropdownMenuItem>
            </>
          ) : null}
        </DropdownMenuContent>
      </DropdownMenu>

      <Dialog open={customOpen} onOpenChange={setCustomOpen}>
        <DialogContent showCloseButton className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Set due date</DialogTitle>
            <DialogDescription>
              Choose a due date for this issue.
            </DialogDescription>
          </DialogHeader>
          <Calendar
            mode="single"
            selected={dueDate ?? undefined}
            onSelect={(date) => {
              onDueDateChange(date ?? null)
              setCustomOpen(false)
            }}
            className="mx-auto rounded-xl border"
          />
        </DialogContent>
      </Dialog>
    </>
  )
}
