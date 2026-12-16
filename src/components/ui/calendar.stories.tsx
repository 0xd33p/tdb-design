import { useState } from "react"
import preview from "../../../.storybook/preview"
import type { DateRange } from "react-day-picker"
import { expect } from "storybook/test"
import { Calendar } from "./calendar"

const december2026 = new Date(2026, 11, 1)

const formatDate = (date: Date) =>
  date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })

const meta = preview.meta({
  component: Calendar,
  parameters: { layout: "centered" },
})

function SingleCalendarDemo() {
  const [selected, setSelected] = useState<Date | undefined>(
    new Date(2026, 11, 15),
  )

  return (
    <div className="flex flex-col items-center gap-3">
      <Calendar
        mode="single"
        selected={selected}
        onSelect={setSelected}
        defaultMonth={december2026}
        className="rounded-xl border"
      />
      <p className="text-sm text-muted-foreground">
        Selected: {selected ? formatDate(selected) : "None"}
      </p>
    </div>
  )
}

export const Single = meta.story({
  render: () => <SingleCalendarDemo />,
  play: async ({ canvas, userEvent }) => {
    expect(canvas.getByText("Selected: December 15, 2026")).toBeVisible()

    await userEvent.click(
      canvas.getByRole("button", { name: /December 20th, 2026/ }),
    )

    expect(canvas.getByText("Selected: December 20, 2026")).toBeVisible()
    expect(
      canvas.getByRole("button", { name: /December 20th, 2026, selected/ }),
    ).toHaveAttribute("data-selected-single", "true")
  },
})

function RangeCalendarDemo() {
  const [range, setRange] = useState<DateRange | undefined>({
    from: new Date(2026, 11, 10),
    to: new Date(2026, 11, 14),
  })

  const label = range?.from
    ? range.to
      ? `${formatDate(range.from)} – ${formatDate(range.to)}`
      : formatDate(range.from)
    : "No dates selected"

  return (
    <div className="flex flex-col items-center gap-3">
      <Calendar
        mode="range"
        selected={range}
        onSelect={setRange}
        defaultMonth={december2026}
        className="rounded-xl border"
      />
      <p className="text-sm text-muted-foreground">{label}</p>
    </div>
  )
}

export const CalendarRange = meta.story({
  render: () => <RangeCalendarDemo />,
  play: async ({ canvas, userEvent }) => {
    expect(
      canvas.getByText("December 10, 2026 – December 14, 2026"),
    ).toBeVisible()

    await userEvent.click(
      canvas.getByRole("button", { name: /December 18th, 2026/ }),
    )

    expect(
      canvas.getByText("December 10, 2026 – December 18, 2026"),
    ).toBeVisible()
    expect(
      canvas.getByRole("button", { name: /December 10th, 2026/ }),
    ).toHaveAttribute("data-range-start", "true")
    expect(
      canvas.getByRole("button", { name: /December 18th, 2026/ }),
    ).toHaveAttribute("data-range-end", "true")
  },
})

function DisabledCalendarDemo() {
  const [selected, setSelected] = useState<Date | undefined>(
    new Date(2026, 11, 15),
  )

  return (
    <div className="flex flex-col items-center gap-3">
      <Calendar
        mode="single"
        selected={selected}
        onSelect={setSelected}
        defaultMonth={december2026}
        disabled={[new Date(2026, 11, 24), new Date(2026, 11, 25)]}
        className="rounded-xl border"
      />
      <p className="text-sm text-muted-foreground">
        {selected ? formatDate(selected) : "No date selected"} · Closed Dec
        24–25
      </p>
    </div>
  )
}

export const DisabledDates = meta.story({
  render: () => <DisabledCalendarDemo />,
  play: async ({ canvas, userEvent }) => {
    expect(
      canvas.getByRole("button", { name: /December 24th, 2026/ }),
    ).toBeDisabled()

    await userEvent.click(
      canvas.getByRole("button", { name: /December 18th, 2026/ }),
    )

    expect(
      canvas.getByText(/December 18, 2026 · Closed Dec 24–25/),
    ).toBeVisible()
  },
})
