import { expect } from "storybook/test"

import preview from "../../../.storybook/preview"
import { Dashboard01 } from "./dashboard-01"

const meta = preview.meta({
  title: "Block/Application/Dashboard",
  component: Dashboard01,
  parameters: {
    layout: "fullscreen",
  },
})

export const Dashboard01Page = meta.story({
  name: "Dashboard 01",
  render: () => <Dashboard01 />,
  play: async ({ canvas }) => {
    expect(canvas.getByText("Total Visitors")).toBeVisible()
  },
})
