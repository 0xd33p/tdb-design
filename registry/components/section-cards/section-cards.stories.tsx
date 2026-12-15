import preview from "../../../.storybook/preview"
import { SectionCards } from "./section-cards"

const meta = preview.meta({
  title: "Component/Application/Section Cards",
  component: SectionCards,
})

export const Default = meta.story({
  args: {
    items: [
      {
        label: "Total Revenue",
        value: "$1,250.00",
        trend: { value: "+12.5%", direction: "up" },
        footer: {
          title: "Trending up this month",
          description: "Visitors for the last 6 months",
        },
      },
      {
        label: "New Customers",
        value: "1,234",
        trend: { value: "-20%", direction: "down" },
        footer: {
          title: "Down 20% this period",
          description: "Acquisition needs attention",
        },
      },
      {
        label: "Active Accounts",
        value: "45,678",
        trend: { value: "+12.5%", direction: "up" },
        footer: {
          title: "Strong user retention",
          description: "Engagement exceed targets",
        },
      },
      {
        label: "Growth Rate",
        value: "4.5%",
        trend: { value: "+4.5%", direction: "up" },
        footer: {
          title: "Steady performance increase",
          description: "Meets growth projections",
        },
      },
    ],
  },
})
