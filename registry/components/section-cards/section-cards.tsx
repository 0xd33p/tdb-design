import { TrendingDownIcon, TrendingUpIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export type SectionCardTrend = {
  value: string
  direction: "up" | "down"
}

export type SectionCardItem = {
  label: string
  value: string
  trend: SectionCardTrend
  footer: {
    title: string
    description: string
  }
}

export type SectionCardsProps = {
  items: SectionCardItem[]
}

function TrendIcon({ direction }: { direction: SectionCardTrend["direction"] }) {
  return direction === "up" ? <TrendingUpIcon /> : <TrendingDownIcon />
}

export function SectionCards({ items }: SectionCardsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4 dark:*:data-[slot=card]:bg-card">
      {items.map((item) => (
        <Card key={item.label} className="@container/card">
          <CardHeader>
            <CardDescription>{item.label}</CardDescription>
            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
              {item.value}
            </CardTitle>
            <CardAction>
              <Badge variant="outline">
                <TrendIcon direction={item.trend.direction} />
                {item.trend.value}
              </Badge>
            </CardAction>
          </CardHeader>
          <CardFooter className="flex-col items-start gap-1.5 text-sm">
            <div className="line-clamp-1 flex gap-2 font-medium">
              {item.footer.title}{" "}
              <TrendIcon direction={item.trend.direction} />
            </div>
            <div className="text-muted-foreground">
              {item.footer.description}
            </div>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}
