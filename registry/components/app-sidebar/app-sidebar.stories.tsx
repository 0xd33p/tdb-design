import {
  BellIcon,
  ChartBarIcon,
  CircleHelpIcon,
  CirclePlusIcon,
  CircleUserRoundIcon,
  CommandIcon,
  CreditCardIcon,
  DatabaseIcon,
  FileChartColumnIcon,
  FileIcon,
  FolderIcon,
  LayoutDashboardIcon,
  ListIcon,
  LogOutIcon,
  MailIcon,
  SearchIcon,
  Settings2Icon,
  ShareIcon,
  Trash2Icon,
  UsersIcon,
} from "lucide-react"
import { expect, screen, waitFor } from "storybook/test"

import { SidebarProvider } from "@/components/ui/sidebar"
import preview from "../../../.storybook/preview"
import { AppSidebar } from "./app-sidebar"

const avatar = "/shadcn.jpg"

const meta = preview.meta({
  title: "Component/Application/App Sidebar",
  component: AppSidebar,
  decorators: [
    (Story) => (
      <SidebarProvider className="min-h-[640px]">
        <Story />
      </SidebarProvider>
    ),
  ],
})

export const Default = meta.story({
  args: {
    brand: { name: "Acme Inc.", url: "#", icon: <CommandIcon className="size-5!" /> },
    navMain: {
      createAction: { label: "Quick Create", icon: <CirclePlusIcon /> },
      secondaryAction: { label: "Inbox", icon: <MailIcon /> },
      items: [
        { title: "Dashboard", url: "#dashboard", icon: <LayoutDashboardIcon /> },
        { title: "Lifecycle", url: "#lifecycle", icon: <ListIcon /> },
        { title: "Analytics", url: "#analytics", icon: <ChartBarIcon /> },
        { title: "Projects", url: "#projects", icon: <FolderIcon /> },
        { title: "Team", url: "#team", icon: <UsersIcon /> },
      ],
    },
    navDocuments: {
      label: "Documents",
      moreLabel: "More",
      actions: [
        { label: "Open", icon: <FolderIcon /> },
        { label: "Share", icon: <ShareIcon /> },
        { label: "Delete", icon: <Trash2Icon />, destructive: true, separatorBefore: true },
      ],
      items: [
        { name: "Data Library", url: "#data-library", icon: <DatabaseIcon /> },
        { name: "Reports", url: "#reports", icon: <FileChartColumnIcon /> },
        { name: "Word Assistant", url: "#word-assistant", icon: <FileIcon /> },
      ],
    },
    navSecondary: {
      items: [
        { title: "Settings", url: "#settings", icon: <Settings2Icon /> },
        { title: "Get Help", url: "#help", icon: <CircleHelpIcon /> },
        { title: "Search", url: "#search", icon: <SearchIcon /> },
      ],
    },
    user: { name: "shadcn", email: "m@example.com", avatar },
    userMenu: [
      { label: "Account", icon: <CircleUserRoundIcon /> },
      { label: "Billing", icon: <CreditCardIcon /> },
      { label: "Notifications", icon: <BellIcon /> },
      { label: "Log out", icon: <LogOutIcon />, separatorBefore: true },
    ],
  },
  play: async ({ canvas, userEvent }) => {
    const search = canvas.getByRole("textbox", { name: "Search workspace" })
    await expect(
      canvas.queryByRole("button", { name: "Clear search" }),
    ).toBeNull()
    await userEvent.type(search, "reports")
    await expect(search).toHaveValue("reports")
    await userEvent.click(
      canvas.getByRole("button", { name: "Clear search" }),
    )
    await expect(search).toHaveValue("")
    await expect(search).toHaveFocus()
    await expect(
      canvas.queryByRole("button", { name: "Clear search" }),
    ).toBeNull()

    await userEvent.click(canvas.getByRole("button", { name: /shadcn/i }))
    const menu = await screen.findByRole("menu")
    await waitFor(() => expect(menu).toBeVisible())
    expect(screen.getByText("Account")).toBeVisible()
  },
})
