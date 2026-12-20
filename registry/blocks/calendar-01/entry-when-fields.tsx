import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import type { CalendarEntryDraft } from "./entry-draft"
import type { CalendarLabels } from "./schema"

type UpdateDraft = <K extends keyof CalendarEntryDraft>(
  key: K,
  value: CalendarEntryDraft[K],
) => void

interface EntryWhenFieldsProps {
  fieldId: (name: string) => string
  labels: CalendarLabels["form"]
  draft: CalendarEntryDraft
  errors: Record<string, string>
  update: UpdateDraft
}

export function EntryWhenFields({
  fieldId,
  labels,
  draft,
  errors,
  update,
}: EntryWhenFieldsProps) {
  return (
    <div className="flex flex-col gap-3">
      <Field orientation="horizontal">
        <Checkbox
          id={fieldId("allDay")}
          checked={draft.allDay}
          onCheckedChange={(checked) => update("allDay", checked === true)}
        />
        <FieldLabel htmlFor={fieldId("allDay")}>{labels.allDay}</FieldLabel>
      </Field>

      {draft.allDay ? (
        <div className="grid grid-cols-2 gap-3">
          <Field data-invalid={Boolean(errors.startDate)} className="gap-1.5">
            <FieldLabel htmlFor={fieldId("startDate")}>
              {labels.start}
            </FieldLabel>
            <Input
              id={fieldId("startDate")}
              type="date"
              value={draft.startDate}
              aria-invalid={Boolean(errors.startDate)}
              onChange={(event) => update("startDate", event.target.value)}
            />
            {errors.startDate && (
              <FieldError errors={[{ message: errors.startDate }]} />
            )}
          </Field>
          <Field data-invalid={Boolean(errors.endDate)} className="gap-1.5">
            <FieldLabel htmlFor={fieldId("endDate")}>
              {labels.end}
            </FieldLabel>
            <Input
              id={fieldId("endDate")}
              type="date"
              value={draft.endDate}
              aria-invalid={Boolean(errors.endDate)}
              onChange={(event) => update("endDate", event.target.value)}
            />
            {errors.endDate && (
              <FieldError errors={[{ message: errors.endDate }]} />
            )}
          </Field>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Field className="gap-1.5">
            <FieldLabel htmlFor={fieldId("startDate")}>
              {labels.start}
            </FieldLabel>
            <Input
              id={fieldId("startDate")}
              type="date"
              value={draft.startDate}
              onChange={(event) => update("startDate", event.target.value)}
            />
          </Field>
          <Field
            data-invalid={Boolean(errors.startTime)}
            className="gap-1.5"
          >
            <FieldLabel htmlFor={fieldId("startTime")}>
              {labels.startTime}
            </FieldLabel>
            <Input
              id={fieldId("startTime")}
              type="time"
              value={draft.startTime}
              aria-invalid={Boolean(errors.startTime)}
              onChange={(event) => update("startTime", event.target.value)}
            />
            {errors.startTime && (
              <FieldError errors={[{ message: errors.startTime }]} />
            )}
          </Field>
          <Field className="gap-1.5">
            <FieldLabel htmlFor={fieldId("endDate")}>{labels.end}</FieldLabel>
            <Input
              id={fieldId("endDate")}
              type="date"
              value={draft.endDate}
              onChange={(event) => update("endDate", event.target.value)}
            />
          </Field>
          <Field data-invalid={Boolean(errors.endTime)} className="gap-1.5">
            <FieldLabel htmlFor={fieldId("endTime")}>
              {labels.endTime}
            </FieldLabel>
            <Input
              id={fieldId("endTime")}
              type="time"
              value={draft.endTime}
              aria-invalid={Boolean(errors.endTime)}
              onChange={(event) => update("endTime", event.target.value)}
            />
            {errors.endTime && (
              <FieldError errors={[{ message: errors.endTime }]} />
            )}
          </Field>
        </div>
      )}
    </div>
  )
}
