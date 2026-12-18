import { expect, waitFor } from "storybook/test"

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
  play: async ({ canvas, userEvent }) => {
    expect(canvas.getByText("Total Visitors")).toBeVisible()
    if (window.matchMedia("(max-width: 767px)").matches) {
      return
    }
    const sidebar = document.querySelector(
      '[data-slot="sidebar"][data-state]',
    )
    const rail = document.querySelector<HTMLButtonElement>(
      '[data-slot="sidebar-rail"]',
    )
    expect(sidebar).toHaveAttribute("data-state", "expanded")
    expect(rail).not.toBeNull()
    if (!rail) {
      return
    }
    await userEvent.click(rail)
    await waitFor(() =>
      expect(sidebar).toHaveAttribute("data-state", "collapsed"),
    )
    await userEvent.click(rail)
    await waitFor(() =>
      expect(sidebar).toHaveAttribute("data-state", "expanded"),
    )
  },
})
