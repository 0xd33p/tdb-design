import type { ReactNode } from "react"
import preview from "../../../.storybook/preview"
import { Badge } from "./badge"
import { DirectionProvider, useDirection } from "./direction"

function DirectionReadout({ children }: { children: ReactNode }) {
  const direction = useDirection()
  return (
    <div className="flex w-80 flex-col gap-3 rounded-2xl border bg-card p-6">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm text-muted-foreground">Text direction</span>
        <Badge variant="secondary">{direction.toUpperCase()}</Badge>
      </div>
      <div className="text-sm leading-relaxed">{children}</div>
    </div>
  )
}

const meta = preview.meta({
  component: DirectionProvider,
  parameters: { layout: "centered" },
  args: {
    direction: "ltr",
  },
})

export const LeftToRight = meta.story({
  render: (args) => (
    <DirectionProvider {...args}>
      <DirectionReadout>
        Monthly report · 24 pages · Updated today
      </DirectionReadout>
    </DirectionProvider>
  ),
})

export const RightToLeft = meta.story({
  args: {
    direction: "rtl",
  },
  render: (args) => (
    <DirectionProvider {...args}>
      <div dir="rtl" lang="ar">
        <DirectionReadout>
          التقرير الشهري · 24 صفحة · تم التحديث اليوم
        </DirectionReadout>
      </div>
    </DirectionProvider>
  ),
})
