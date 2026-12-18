import { BellIcon, ChartBarIcon, LayoutDashboardIcon, ListIcon } from "lucide-react"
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

export const UnreadBadge = meta.story({
  name: "With unread badge",
  args: {
    label: "Workspace",
    items: [
      {
        title: "Notification",
        url: "#notification",
        icon: <BellIcon />,
        isActive: true,
        badge: 4,
      },
      { title: "Lifecycle", url: "#lifecycle", icon: <ListIcon />, badge: 0 },
      { title: "Analytics", url: "#analytics", icon: <ChartBarIcon /> },
    ],
  },
  play: async ({ canvas }) => {
    const notification = canvas.getByRole("link", { name: "Notification" })
    expect(notification).toHaveAttribute("data-active")
    expect(
      notification
        .closest("li")
        ?.querySelector('[data-slot="sidebar-menu-badge"]'),
    ).toHaveTextContent("4")
    expect(canvas.queryByText("0")).toBeNull()
  },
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
