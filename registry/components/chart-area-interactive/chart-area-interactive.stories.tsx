import { expect } from "storybook/test"

import preview from "../../../.storybook/preview"
import { ChartAreaInteractive } from "./chart-area-interactive"

const data = Array.from({ length: 10 }, (_, index) => ({
  date: `2024-06-${String(index + 21).padStart(2, "0")}`,
  desktop: 120 + index * 18,
  mobile: 80 + index * 14,
}))

const meta = preview.meta({
  title: "Component/Application/Chart Area Interactive",
  component: ChartAreaInteractive,
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
})

export const Default = meta.story({
  args: {
    title: "Total Visitors",
    description: "Total for the last 3 months",
    compactDescription: "Last 3 months",
    selectLabel: "Select a range",
    xKey: "date",
    series: [
      { key: "desktop", label: "Desktop" },
      { key: "mobile", label: "Mobile" },
    ],
    ranges: [
      { value: "30d", label: "Last 30 days", days: 30 },
      { value: "7d", label: "Last 7 days", days: 7 },
    ],
    defaultRange: "30d",
    data,
  },
  play: async ({ canvas, userEvent }) => {
    const sevenDays = canvas.getByRole("button", { name: "Last 7 days" })
    await userEvent.click(sevenDays)
    expect(sevenDays).toHaveAttribute("aria-pressed", "true")
  },
})
