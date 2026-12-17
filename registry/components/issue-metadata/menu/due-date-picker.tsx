import { CalendarIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { formatRelativeDueDate } from "../dates"
import { IssuePicker } from "./issue-menu"

export function DueDatePicker({
  dueDate,
  onChange,
}: {
  dueDate: Date | null
  onChange: (value: Date | null) => void
}) {
  return (
    <IssuePicker
      width="w-auto"
      trigger={
        <Button
          type="button"
          variant="ghost"
          size="sm"
          aria-label={
            dueDate ? `Due date ${formatRelativeDueDate(dueDate)}` : "Set due date"
          }
          className="h-7 w-fit max-w-full justify-start gap-2 rounded-full border-0 px-1 font-normal text-foreground"
        >
          <CalendarIcon
            className={dueDate ? "text-destructive" : "text-muted-foreground"}
          />
          {dueDate ? formatRelativeDueDate(dueDate) : "Due date"}
        </Button>
      }
    >
      {(close) => (
        <div className="flex flex-col">
          <Calendar
            mode="single"
            selected={dueDate ?? undefined}
            onSelect={(date) => {
              onChange(date ?? null)
              close()
            }}
            className="p-1"
          />
          {dueDate ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="m-1 justify-start"
              onClick={() => {
                onChange(null)
                close()
              }}
            >
              Clear due date
            </Button>
          ) : null}
        </div>
      )}
    </IssuePicker>
  )
}
