import { useRef, useState } from "react"
import {
  CalendarDaysIcon,
  ChartColumnIcon,
  CommandIcon,
  FolderIcon,
  FolderOpenIcon,
  InboxIcon,
  LayoutDashboardIcon,
  MoreHorizontalIcon,
  MoreVerticalIcon,
  PlusIcon,
  SearchIcon,
  SettingsIcon,
  XIcon,
} from "lucide-react"
import preview from "../../../.storybook/preview"
import { expect, waitFor } from "storybook/test"
import { Button } from "./button"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "./input-group"
import { Separator } from "./separator"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
} from "./sidebar"

const meta = preview.meta({
  component: SidebarProvider,
  parameters: { layout: "fullscreen" },
})

function SidebarSearch() {
  const [query, setQuery] = useState("")
  const inputRef = useRef<HTMLInputElement>(null)

  return (
    <InputGroup className="h-8">
      <InputGroupAddon>
        <SearchIcon />
      </InputGroupAddon>
      <InputGroupInput
        ref={inputRef}
        aria-label="Search workspace"
        placeholder="Search..."
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      {query ? (
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            size="icon-xs"
            aria-label="Clear search"
            onClick={() => {
              setQuery("")
              inputRef.current?.focus()
            }}
          >
            <XIcon />
          </InputGroupButton>
        </InputGroupAddon>
      ) : null}
    </InputGroup>
  )
}

function SidebarNav() {
  return (
    <>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" tooltip="Acme Studio">
              <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                <CommandIcon strokeWidth={2} className="size-4" />
              </div>
              <div className="grid flex-1 text-left leading-tight">
                <span className="truncate font-medium">Acme Studio</span>
                <span className="truncate text-xs text-muted-foreground">
                  Pro workspace
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <SidebarSearch />
      </SidebarHeader>
      <SidebarSeparator />
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Workspace</SidebarGroupLabel>
          <SidebarGroupAction aria-label="Add project" title="Add project">
            <PlusIcon strokeWidth={2} />
          </SidebarGroupAction>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton isActive tooltip="Dashboard">
                  <LayoutDashboardIcon strokeWidth={2} />
                  <span>Dashboard</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Inbox">
                  <InboxIcon strokeWidth={2} />
                  <span>Inbox</span>
                </SidebarMenuButton>
                <SidebarMenuBadge>12</SidebarMenuBadge>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Calendar">
                  <CalendarDaysIcon strokeWidth={2} />
                  <span>Calendar</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Analytics">
                  <ChartColumnIcon strokeWidth={2} />
                  <span>Analytics</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Projects</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Website Redesign">
                  <FolderIcon strokeWidth={2} />
                  <span>Website Redesign</span>
                </SidebarMenuButton>
                <SidebarMenuAction
                  showOnHover
                  aria-label="Website Redesign actions"
                >
                  <MoreHorizontalIcon strokeWidth={2} />
                </SidebarMenuAction>
                <SidebarMenuSub>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton href="#" isActive>
                      Overview
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton href="#">Tasks</SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton href="#">Files</SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                </SidebarMenuSub>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Mobile App">
                  <FolderOpenIcon strokeWidth={2} />
                  <span>Mobile App</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Settings">
              <SettingsIcon strokeWidth={2} />
              <span>Settings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" tooltip="Maya Chen">
              <div className="flex size-8 items-center justify-center rounded-full bg-sidebar-accent text-xs font-medium text-sidebar-accent-foreground">
                MC
              </div>
              <div className="grid flex-1 text-left leading-tight">
                <span className="truncate font-medium">Maya Chen</span>
                <span className="truncate text-xs text-muted-foreground">
                  maya@acme.dev
                </span>
              </div>
              <MoreVerticalIcon strokeWidth={2} />
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </>
  )
}

function AppHeader() {
  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
      <SidebarTrigger aria-label="Toggle navigation" className="-ml-1" />
      <Separator
        orientation="vertical"
        className="mr-2 h-4 data-vertical:self-center"
      />
      <h1 className="text-sm font-medium">Dashboard</h1>
      <div className="ml-auto flex items-center gap-2">
        <Button variant="ghost" size="sm">
          Share
        </Button>
        <Button size="sm">New project</Button>
      </div>
    </header>
  )
}

function AppContent() {
  return (
    <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
      <div className="space-y-1">
        <h2 className="text-2xl font-semibold tracking-tight">
          Good morning, Maya
        </h2>
        <p className="text-sm text-muted-foreground">
          You have 4 tasks due today and 12 unread updates across your projects.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border p-4">
          <p className="text-sm text-muted-foreground">Active projects</p>
          <p className="mt-2 text-2xl font-semibold">6</p>
          <p className="text-xs text-muted-foreground">2 shipping this week</p>
        </div>
        <div className="rounded-xl border p-4">
          <p className="text-sm text-muted-foreground">Tasks due today</p>
          <p className="mt-2 text-2xl font-semibold">4</p>
          <p className="text-xs text-muted-foreground">Across 3 projects</p>
        </div>
        <div className="rounded-xl border p-4">
          <p className="text-sm text-muted-foreground">Unread updates</p>
          <p className="mt-2 text-2xl font-semibold">12</p>
          <p className="text-xs text-muted-foreground">Since yesterday</p>
        </div>
      </div>
    </div>
  )
}

function SidebarApp({
  defaultOpen = true,
  collapsible = "offcanvas",
  variant = "sidebar",
}: {
  defaultOpen?: boolean
  collapsible?: "offcanvas" | "icon" | "none"
  variant?: "sidebar" | "floating" | "inset"
}) {
  return (
    <SidebarProvider defaultOpen={defaultOpen}>
      <Sidebar collapsible={collapsible} variant={variant}>
        <SidebarNav />
      </Sidebar>
      <SidebarInset>
        <AppHeader />
        <AppContent />
      </SidebarInset>
    </SidebarProvider>
  )
}

export const Default = meta.story({
  render: () => <SidebarApp />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const sidebar = canvasElement.querySelector('[data-slot="sidebar"]')
    const sidebarInner = sidebar?.querySelector('[data-slot="sidebar-inner"]')
    const sidebarSeparator = sidebar?.querySelector(
      '[data-slot="sidebar-separator"]',
    )
    const header = canvasElement.querySelector("header")
    const separator = header?.querySelector('[data-slot="separator"]')
    const trigger = canvas.getByRole("button", { name: "Toggle navigation" })

    if (!header || !separator || !sidebarInner || !sidebarSeparator) {
      throw new Error("Sidebar layout elements not found")
    }

    const headerRect = header.getBoundingClientRect()
    const separatorRect = separator.getBoundingClientRect()
    const sidebarInnerRect = sidebarInner.getBoundingClientRect()
    const sidebarSeparatorRect = sidebarSeparator.getBoundingClientRect()

    await expect(
      Math.abs(
        separatorRect.top +
          separatorRect.height / 2 -
          (headerRect.top + headerRect.height / 2),
      ),
    ).toBeLessThan(1)
    await expect(sidebarSeparatorRect.left).toBeGreaterThanOrEqual(
      sidebarInnerRect.left,
    )
    await expect(sidebarSeparatorRect.right).toBeLessThanOrEqual(
      sidebarInnerRect.right,
    )
    await expect(sidebar).toHaveAttribute("data-state", "expanded")

    const search = canvas.getByRole("textbox", { name: "Search workspace" })
    await expect(
      canvas.queryByRole("button", { name: "Clear search" }),
    ).toBeNull()
    await userEvent.type(search, "tasks")
    await expect(search).toHaveValue("tasks")
    await userEvent.click(canvas.getByRole("button", { name: "Clear search" }))
    await expect(search).toHaveValue("")
    await expect(search).toHaveFocus()
    await expect(
      canvas.queryByRole("button", { name: "Clear search" }),
    ).toBeNull()

    await userEvent.click(trigger)
    await waitFor(() =>
      expect(sidebar).toHaveAttribute("data-state", "collapsed"),
    )

    await userEvent.click(trigger)
    await waitFor(() =>
      expect(sidebar).toHaveAttribute("data-state", "expanded"),
    )
  },
})

export const Inset = meta.story({
  render: () => <SidebarApp variant="inset" />,
})

export const Floating = meta.story({
  render: () => <SidebarApp variant="floating" />,
})

export const IconCollapsed = meta.story({
  render: () => <SidebarApp defaultOpen={false} collapsible="icon" />,
  play: async ({ canvas, canvasElement, userEvent }) => {
    const sidebar = canvasElement.querySelector('[data-slot="sidebar"]')
    const trigger = canvas.getByRole("button", { name: "Toggle navigation" })

    await expect(sidebar).toHaveAttribute("data-state", "collapsed")
    await expect(sidebar).toHaveAttribute("data-collapsible", "icon")

    await userEvent.click(trigger)
    await waitFor(() =>
      expect(sidebar).toHaveAttribute("data-state", "expanded"),
    )
    await expect(sidebar).toHaveAttribute("data-collapsible", "")
  },
})
