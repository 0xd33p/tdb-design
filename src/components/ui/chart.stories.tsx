import {
  Area,
  AreaChart,
  Bar as BarSeries,
  BarChart,
  CartesianGrid,
  Line as LineSeries,
  LineChart,
  XAxis,
} from "recharts"
import preview from "../../../.storybook/preview"
import { expect } from "storybook/test"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "./chart"

const barData = [
  { month: "Jan", desktop: 1860, mobile: 820 },
  { month: "Feb", desktop: 2140, mobile: 940 },
  { month: "Mar", desktop: 2480, mobile: 1120 },
  { month: "Apr", desktop: 2310, mobile: 1060 },
  { month: "May", desktop: 2790, mobile: 1280 },
  { month: "Jun", desktop: 3120, mobile: 1410 },
]

const barConfig = {
  desktop: { label: "Desktop", color: "var(--chart-2)" },
  mobile: { label: "Mobile", color: "var(--chart-4)" },
} satisfies ChartConfig

const lineData = [
  { month: "Jan", revenue: 12480, expenses: 8200 },
  { month: "Feb", revenue: 13820, expenses: 8450 },
  { month: "Mar", revenue: 15940, expenses: 9120 },
  { month: "Apr", revenue: 15120, expenses: 8940 },
  { month: "May", revenue: 17650, expenses: 9680 },
  { month: "Jun", revenue: 19400, expenses: 10240 },
]

const lineConfig = {
  revenue: { label: "Revenue", color: "var(--chart-2)" },
  expenses: { label: "Expenses", color: "var(--chart-4)" },
} satisfies ChartConfig

const areaData = [
  { month: "Jan", organic: 1240, paid: 640 },
  { month: "Feb", organic: 1580, paid: 720 },
  { month: "Mar", organic: 1720, paid: 890 },
  { month: "Apr", organic: 1640, paid: 930 },
  { month: "May", organic: 1980, paid: 1040 },
  { month: "Jun", organic: 2260, paid: 1180 },
]

const areaConfig = {
  organic: { label: "Organic", color: "var(--chart-3)" },
  paid: { label: "Paid", color: "var(--chart-5)" },
} satisfies ChartConfig

const meta = preview.meta({
  component: ChartContainer,
  parameters: { layout: "centered" },
})

export const Bar = meta.story({
  render: () => (
    <div className="w-[36rem] max-w-full">
      <ChartContainer config={barConfig} className="w-full">
        <BarChart data={barData}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="month"
            tickLine={false}
            tickMargin={8}
            axisLine={false}
          />
          <ChartTooltip
            content={<ChartTooltipContent />}
            isAnimationActive={false}
          />
          <ChartLegend content={<ChartLegendContent />} />
          <BarSeries
            dataKey="desktop"
            fill="var(--color-desktop)"
            radius={4}
            isAnimationActive={false}
          />
          <BarSeries
            dataKey="mobile"
            fill="var(--color-mobile)"
            radius={4}
            isAnimationActive={false}
          />
        </BarChart>
      </ChartContainer>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    expect(canvas.getByText("Desktop")).toBeVisible()
    await userEvent.tab()
    expect(await canvas.findByText("1,860")).toBeVisible()
    expect(canvas.getByText("820")).toBeVisible()
  },
})

export const Line = meta.story({
  render: () => (
    <div className="w-[36rem] max-w-full">
      <ChartContainer config={lineConfig} className="w-full">
        <LineChart data={lineData}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="month"
            tickLine={false}
            tickMargin={8}
            axisLine={false}
          />
          <ChartTooltip
            content={<ChartTooltipContent indicator="line" />}
            isAnimationActive={false}
          />
          <ChartLegend content={<ChartLegendContent />} />
          <LineSeries
            dataKey="revenue"
            type="monotone"
            stroke="var(--color-revenue)"
            strokeWidth={2}
            dot={false}
            isAnimationActive={false}
          />
          <LineSeries
            dataKey="expenses"
            type="monotone"
            stroke="var(--color-expenses)"
            strokeWidth={2}
            dot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </ChartContainer>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    expect(canvas.getByText("Revenue")).toBeVisible()
    await userEvent.tab()
    expect(await canvas.findByText("12,480")).toBeVisible()
    expect(canvas.getByText("8,200")).toBeVisible()
  },
})

export const AreaStory = meta.story({
  name: "Area",
  render: () => (
    <div className="w-[36rem] max-w-full">
      <ChartContainer config={areaConfig} className="w-full">
        <AreaChart data={areaData}>
          <defs>
            <linearGradient id="fillOrganic" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="5%"
                stopColor="var(--color-organic)"
                stopOpacity={0.8}
              />
              <stop
                offset="95%"
                stopColor="var(--color-organic)"
                stopOpacity={0.1}
              />
            </linearGradient>
            <linearGradient id="fillPaid" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="5%"
                stopColor="var(--color-paid)"
                stopOpacity={0.8}
              />
              <stop
                offset="95%"
                stopColor="var(--color-paid)"
                stopOpacity={0.1}
              />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="month"
            tickLine={false}
            tickMargin={8}
            axisLine={false}
          />
          <ChartTooltip
            content={<ChartTooltipContent />}
            isAnimationActive={false}
          />
          <ChartLegend content={<ChartLegendContent />} />
          <Area
            dataKey="organic"
            type="natural"
            stackId="visitors"
            fill="url(#fillOrganic)"
            stroke="var(--color-organic)"
            isAnimationActive={false}
          />
          <Area
            dataKey="paid"
            type="natural"
            stackId="visitors"
            fill="url(#fillPaid)"
            stroke="var(--color-paid)"
            isAnimationActive={false}
          />
        </AreaChart>
      </ChartContainer>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    expect(canvas.getByText("Organic")).toBeVisible()
    await userEvent.tab()
    expect(await canvas.findByText("1,240")).toBeVisible()
    expect(canvas.getByText("640")).toBeVisible()
  },
})
