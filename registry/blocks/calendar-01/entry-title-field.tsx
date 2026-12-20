import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import type { CalendarLabels } from "./schema"

type EntryTitleFieldProps = {
  id: string
  labels: CalendarLabels["form"]
  value: string
  error?: string
  variant?: "labeled" | "draft"
  onChange: (value: string) => void
}

export function EntryTitleField({
  id,
  labels,
  value,
  error,
  variant = "labeled",
  onChange,
}: EntryTitleFieldProps) {
  if (variant === "draft") {
    return (
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <Input
          id={id}
          aria-label={labels.title}
          placeholder={labels.title}
          autoComplete="off"
          autoFocus
          value={value}
          aria-invalid={Boolean(error)}
          onChange={(event) => onChange(event.target.value)}
          className="h-auto border-0 bg-transparent px-0 text-2xl font-semibold tracking-tight shadow-none focus-visible:ring-0 md:text-2xl dark:bg-transparent"
        />
        {error && <FieldError errors={[{ message: error }]} />}
      </div>
    )
  }

  return (
    <Field data-invalid={Boolean(error)}>
      <FieldLabel htmlFor={id}>
        {labels.title} <span className="text-destructive">*</span>
      </FieldLabel>
      <Input
        id={id}
        value={value}
        aria-invalid={Boolean(error)}
        onChange={(event) => onChange(event.target.value)}
      />
      {error && <FieldError errors={[{ message: error }]} />}
    </Field>
  )
}
