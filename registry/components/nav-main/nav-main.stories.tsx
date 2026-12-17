import {
  BotIcon,
  ChartBarIcon,
  CirclePlusIcon,
  FolderIcon,
  LayoutDashboardIcon,
  ListIcon,
  MailIcon,
  SquareTerminalIcon,
  UsersIcon,
} from "lucide-react"
import { expect, fn, waitFor } from "storybook/test"

import { SidebarProvider } from "@/components/ui/sidebar"
import preview from "../../../.storybook/preview"
import { NavMain } from "./nav-main"

const createClick = fn()

const meta = preview.meta({
  title: "Component/Application/Nav Main",
  component: NavMain,
  decorators: [
    (Story) => (
      <SidebarProvider className="min-h-96">
        <div className="w-64">
          <Story />
        </div>
      </SidebarProvider>
    ),
  ],
})

export const Default = meta.story({
  args: {
    createAction: {
      label: "Quick Create",
      icon: <CirclePlusIcon />,
      onClick: createClick,
    },
    secondaryAction: { label: "Inbox", icon: <MailIcon /> },
    items: [
      { title: "Dashboard", url: "#dashboard", icon: <LayoutDashboardIcon /> },
      { title: "Lifecycle", url: "#lifecycle", icon: <ListIcon /> },
      { title: "Analytics", url: "#analytics", icon: <ChartBarIcon /> },
      { title: "Projects", url: "#projects", icon: <FolderIcon /> },
      { title: "Team", url: "#team", icon: <UsersIcon /> },
    ],
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Quick Create" }))
    expect(createClick).toHaveBeenCalledOnce()
  },
})

export const CollapsibleGroups = meta.story({
  name: "Collapsible Groups",
  args: {
    label: "Platform",
    items: [
      {
        title: "Playground",
        url: "#playground",
        icon: <SquareTerminalIcon />,
        isActive: true,
        items: [
          { title: "History", url: "#history" },
          { title: "Starred", url: "#starred" },
        ],
      },
      {
        title: "Models",
        url: "#models",
        icon: <BotIcon />,
        items: [{ title: "Genesis", url: "#genesis" }],
      },
    ],
  },
  play: async ({ canvas, userEvent }) => {
    expect(canvas.getByText("Platform")).toBeVisible()
    expect(canvas.getByRole("link", { name: "History" })).toBeVisible()
    expect(canvas.queryByRole("link", { name: "Genesis" })).toBeNull()
    await userEvent.click(canvas.getByRole("button", { name: "Models" }))
    expect(await canvas.findByRole("link", { name: "Genesis" })).toBeVisible()
    await userEvent.click(canvas.getByRole("button", { name: "Models" }))
    await waitFor(() =>
      expect(canvas.queryByRole("link", { name: "Genesis" })).toBeNull(),
    )
  },
})
