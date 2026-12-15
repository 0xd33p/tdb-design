import * as React from "react"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import type { DataTableDetailChart } from "@/registry/components/data-table/schema"

export function TableDetailChart({ chart }: { chart: DataTableDetailChart }) {
  const chartId = React.useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const config = Object.fromEntries(
    chart.series.map((item, index) => [
      item.key,
      {
        label: item.label,
        color: `var(--chart-${(index % 5) + 1})`,
      },
    ]),
  ) as ChartConfig

  return (
    <ChartContainer config={config}>
      <AreaChart
        accessibilityLayer
        data={chart.data}
        margin={{
          left: 0,
          right: 10,
        }}
      >
        <defs>
          {chart.series.map((item) => (
            <linearGradient
              key={item.key}
              id={`${chartId}-fill-${item.key}`}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="5%"
                stopColor={`var(--color-${item.key})`}
                stopOpacity={0.8}
              />
              <stop
                offset="95%"
                stopColor={`var(--color-${item.key})`}
                stopOpacity={0.1}
              />
            </linearGradient>
          ))}
        </defs>
        <CartesianGrid vertical={false} />
        <XAxis dataKey={chart.xKey} tickLine={false} axisLine={false} hide />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent indicator="dot" />}
        />
        {chart.series.map((item) => (
          <Area
            key={item.key}
            dataKey={item.key}
            type="natural"
            fill={`url(#${chartId}-fill-${item.key})`}
            stroke={`var(--color-${item.key})`}
            stackId="a"
          />
        ))}
      </AreaChart>
    </ChartContainer>
  )
}
