import {
  AudioWaveformIcon,
  BellIcon,
  ChartBarIcon,
  CircleHelpIcon,
  CircleUserRoundIcon,
  CommandIcon,
  CreditCardIcon,
  DatabaseIcon,
  FileChartColumnIcon,
  FileIcon,
  FolderIcon,
  GalleryVerticalEndIcon,
  LayoutDashboardIcon,
  ListIcon,
  LogOutIcon,
  SearchIcon,
  Settings2Icon,
  ShareIcon,
  Trash2Icon,
  UsersIcon,
} from "lucide-react"
import { expect, screen, waitFor } from "storybook/test"

import { SidebarProvider } from "@/components/ui/sidebar"
import preview from "../../../.storybook/preview"
import { TeamSwitcher } from "@/registry/components/team-switcher/team-switcher"
import { AppSidebar } from "./app-sidebar"

const avatar = "/shadcn.jpg"

const teams = [
  { name: "Acme Inc", plan: "Enterprise", logo: <GalleryVerticalEndIcon /> },
  { name: "Acme Corp.", plan: "Startup", logo: <AudioWaveformIcon /> },
  { name: "Evil Corp.", plan: "Free", logo: <CommandIcon /> },
]

const navMain = {
  items: [
    { title: "Dashboard", url: "#dashboard", icon: <LayoutDashboardIcon /> },
    { title: "Lifecycle", url: "#lifecycle", icon: <ListIcon /> },
    { title: "Analytics", url: "#analytics", icon: <ChartBarIcon /> },
    { title: "Team", url: "#team", icon: <UsersIcon /> },
  ],
}

const navWork = {
  label: "Work",
  items: [
    { title: "Issues", url: "#issues", icon: <ListIcon /> },
    { title: "Projects", url: "#projects", icon: <FolderIcon /> },
  ],
}

const navDocuments = {
  label: "Documents",
  moreLabel: "More",
  actions: [
    { label: "Open", icon: <FolderIcon /> },
    { label: "Share", icon: <ShareIcon /> },
    {
      label: "Delete",
      icon: <Trash2Icon />,
      destructive: true,
      separatorBefore: true,
    },
  ],
  items: [
    { name: "Data Library", url: "#data-library", icon: <DatabaseIcon /> },
    { name: "Reports", url: "#reports", icon: <FileChartColumnIcon /> },
    {
      name: "Word Assistant",
      url: "#word-assistant",
      icon: <FileIcon />,
    },
  ],
}

const navSecondary = {
  items: [
    { title: "Settings", url: "#settings", icon: <Settings2Icon /> },
    { title: "Get Help", url: "#help", icon: <CircleHelpIcon /> },
    { title: "Search", url: "#search", icon: <SearchIcon /> },
  ],
}

const user = { name: "shadcn", email: "m@example.com", avatar }
const userMenu = [
  { label: "Account", icon: <CircleUserRoundIcon /> },
  { label: "Billing", icon: <CreditCardIcon /> },
  { label: "Notifications", icon: <BellIcon /> },
  { label: "Log out", icon: <LogOutIcon />, separatorBefore: true },
]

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
    navMain,
    navWork,
    navDocuments,
    navSecondary,
    user,
    userMenu,
  },
  play: async ({ canvas, userEvent }) => {
    expect(canvas.getByText("Work")).toBeVisible()
    const brand = canvas.getByRole("link", { name: "Acme Inc." })
    expect(brand).toBeVisible()
    expect(brand.getBoundingClientRect().height).toBe(48)
    expect(canvas.getByRole("link", { name: "Issues" })).toBeVisible()
    expect(canvas.getByRole("link", { name: "Projects" })).toBeVisible()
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

export const CustomLogo = meta.story({
  name: "Custom logo",
  args: {
    brand: {
      name: "Acme Inc.",
      url: "#",
      logo: <img src={avatar} alt="" className="h-6 w-auto rounded" />,
    },
    navMain,
    navWork,
    navSecondary,
    user,
    userMenu,
  },
  play: async ({ canvas }) => {
    const brand = canvas.getByRole("link", { name: "Acme Inc." })
    expect(brand).toBeVisible()
    expect(brand.getBoundingClientRect().height).toBe(48)
    expect(canvas.queryByText("Acme Inc.")).toBeNull()
  },
})

export const CustomSlots = meta.story({
  name: "Custom navigation and footer",
  args: {
    brand: { name: "Acme Inc.", url: "#", icon: <CommandIcon className="size-5!" /> },
    search: false,
    nav: (
      <nav aria-label="Custom navigation">
        <a href="#custom">Custom link</a>
      </nav>
    ),
    footer: <div>Custom footer</div>,
  },
  play: async ({ canvas }) => {
    expect(
      canvas.getByRole("link", { name: "Custom link" }),
    ).toBeVisible()
    expect(canvas.getByText("Custom footer")).toBeVisible()
    expect(canvas.queryByRole("textbox")).toBeNull()
  },
})

export const Workspace = meta.story({
  name: "Team Workspace",
  args: {
    collapsible: "icon",
    header: <TeamSwitcher teams={teams} />,
    navMain,
    navProjects: { ...navDocuments, label: "Projects" },
    user,
    userMenu,
    search: false,
    rail: true,
  },
  play: async ({ canvas, userEvent }) => {
    if (window.matchMedia("(max-width: 767px)").matches) {
      return
    }
    expect(canvas.queryByRole("textbox")).toBeNull()
    await userEvent.click(canvas.getByRole("button", { name: /Acme Inc/i }))
    const menu = await screen.findByRole("menu")
    await waitFor(() => expect(menu).toBeVisible())
    await userEvent.click(
      screen.getByRole("menuitem", { name: /Acme Corp\./i }),
    )
    expect(canvas.getByRole("button", { name: /Acme Corp\./i })).toBeVisible()
  },
})
