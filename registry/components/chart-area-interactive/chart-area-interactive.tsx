"use client"

import * as React from "react"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/components/ui/toggle-group"

export type ChartAreaSeries = {
  key: string
  label: string
}

export type ChartAreaRange = {
  value: string
  label: string
  days: number
}

export type ChartAreaRow = Record<string, string | number>

export type ChartAreaInteractiveProps = {
  title: string
  description: string
  compactDescription?: string
  selectLabel: string
  xKey: string
  series: ChartAreaSeries[]
  ranges: ChartAreaRange[]
  defaultRange: string
  data: ChartAreaRow[]
}

function formatChartDate(value: unknown) {
  return new Date(String(value)).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  })
}

export function ChartAreaInteractive({
  title,
  description,
  compactDescription,
  selectLabel,
  xKey,
  series,
  ranges,
  defaultRange,
  data,
}: ChartAreaInteractiveProps) {
  const [timeRange, setTimeRange] = React.useState(defaultRange)
  const chartId = React.useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const selectedRange = ranges.find((range) => range.value === timeRange) ?? ranges[0]
  const chartConfig = Object.fromEntries(
    series.map((item, index) => [
      item.key,
      {
        label: item.label,
        color: `var(--chart-${(index % 5) + 1})`,
      },
    ]),
  ) as ChartConfig
  const referenceDate = data.reduce((latest, row) => {
    const date = new Date(String(row[xKey]))
    if (Number.isNaN(date.getTime())) {
      return latest
    }
    return date > latest ? date : latest
  }, new Date(0))
  const filteredData = selectedRange
    ? data.filter((row) => {
        const date = new Date(String(row[xKey]))
        if (Number.isNaN(date.getTime())) {
          return true
        }
        const startDate = new Date(referenceDate)
        startDate.setDate(startDate.getDate() - selectedRange.days)
        return date >= startDate
      })
    : data
  const activeRange = selectedRange?.value ?? timeRange

  return (
    <Card className="@container/card">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>
          <span className="hidden @[540px]/card:block">{description}</span>
          <span className="@[540px]/card:hidden">
            {compactDescription ?? description}
          </span>
        </CardDescription>
        <CardAction>
          <ToggleGroup
            multiple={false}
            value={activeRange ? [activeRange] : []}
            onValueChange={(value) => {
              setTimeRange(value[0] ?? defaultRange)
            }}
            variant="outline"
            className="hidden *:data-[slot=toggle-group-item]:px-4! @[767px]/card:flex"
          >
            {ranges.map((range) => (
              <ToggleGroupItem key={range.value} value={range.value}>
                {range.label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <Select
            value={activeRange}
            onValueChange={(value) => {
              if (value !== null) {
                setTimeRange(value)
              }
            }}
          >
            <SelectTrigger
              className="flex w-40 **:data-[slot=select-value]:block **:data-[slot=select-value]:truncate @[767px]/card:hidden"
              size="sm"
              aria-label={selectLabel}
            >
              <SelectValue placeholder={ranges[0]?.label} />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              {ranges.map((range) => (
                <SelectItem
                  key={range.value}
                  value={range.value}
                  className="rounded-lg"
                >
                  {range.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardAction>
      </CardHeader>
      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[250px] w-full"
        >
          <AreaChart data={filteredData}>
            <defs>
              {series.map((item, index) => (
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
                    stopOpacity={index === 0 ? 1 : 0.8}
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
            <XAxis
              dataKey={xKey}
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={formatChartDate}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  labelFormatter={formatChartDate}
                  indicator="dot"
                />
              }
            />
            {series.map((item) => (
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
      </CardContent>
    </Card>
  )
}
