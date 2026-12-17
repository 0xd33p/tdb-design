import { ChartBarIcon, LayoutDashboardIcon, ListIcon } from "lucide-react"
import { expect } from "storybook/test"

import { SidebarProvider } from "@/components/ui/sidebar"
import preview from "../../../.storybook/preview"
import { NavFlat } from "./nav-flat"

const meta = preview.meta({
  title: "Component/Application/Nav Flat",
  component: NavFlat,
  decorators: [
    (Story) => (
      <SidebarProvider className="min-h-64">
        <div className="w-64">
          <Story />
        </div>
      </SidebarProvider>
    ),
  ],
})

export const Default = meta.story({
  args: {
    label: "Workspace",
    items: [
      {
        title: "Dashboard",
        url: "#dashboard",
        icon: <LayoutDashboardIcon />,
        isActive: true,
      },
      { title: "Lifecycle", url: "#lifecycle", icon: <ListIcon /> },
      { title: "Analytics", url: "#analytics", icon: <ChartBarIcon /> },
    ],
  },
  play: async ({ canvas }) => {
    expect(canvas.getByText("Workspace")).toBeVisible()
    expect(canvas.getByRole("link", { name: "Dashboard" })).toBeVisible()
    expect(canvas.getByRole("link", { name: "Lifecycle" })).toBeVisible()
  },
})
