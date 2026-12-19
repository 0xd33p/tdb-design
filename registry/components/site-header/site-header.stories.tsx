import type { CSSProperties } from "react"
import {
  BellIcon,
  CircleUserRoundIcon,
  CreditCardIcon,
  LogOutIcon,
} from "lucide-react"
import { expect, fn, screen, waitFor } from "storybook/test"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { SidebarProvider } from "@/components/ui/sidebar"
import preview from "../../../.storybook/preview"
import { SiteHeader } from "./site-header"

const headerStyle = { "--header-height": "3rem" } as CSSProperties
const logoutClick = fn()
const user = {
  name: "Luyen Bui",
  email: "luyen@example.com",
  avatar: "/avatars/person-1.webp",
}
const userMenu = [
  { label: "Account", icon: <CircleUserRoundIcon /> },
  { label: "Billing", icon: <CreditCardIcon /> },
  { label: "Notifications", icon: <BellIcon /> },
  {
    label: "Log out",
    icon: <LogOutIcon />,
    separatorBefore: true,
    onClick: logoutClick,
  },
]

const meta = preview.meta({
  title: "Component/Application/Site Header",
  component: SiteHeader,
  decorators: [
    (Story) => (
      <SidebarProvider className="min-h-40" style={headerStyle}>
        <div className="w-full">
          <Story />
        </div>
      </SidebarProvider>
    ),
  ],
})

export const Default = meta.story({
  args: {
    breadcrumb: (
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#workspace">Workspace</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Dashboard</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    ),
    user,
    userMenu,
  },
  play: async ({ canvas, userEvent }) => {
    expect(canvas.getByRole("navigation", { name: "breadcrumb" })).toBeVisible()
    expect(canvas.getByRole("link", { name: "Workspace" })).toBeVisible()
    expect(canvas.getByText("Dashboard")).toBeVisible()
    await userEvent.click(canvas.getByRole("button", { name: "Toggle Sidebar" }))
    expect(document.cookie).toContain("sidebar_state=false")
    await userEvent.click(
      canvas.getByRole("button", { name: "Luyen Bui account menu" }),
    )
    const menu = await screen.findByRole("menu")
    await waitFor(() => expect(menu).toBeVisible())
    expect(screen.getByText("luyen@example.com")).toBeVisible()
    await userEvent.click(
      await screen.findByRole("menuitem", { name: "Log out" }),
    )
    expect(logoutClick).toHaveBeenCalledOnce()
  },
})

export const NestedBreadcrumb = meta.story({
  name: "Nested breadcrumb",
  args: {
    breadcrumb: (
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#workspace">Workspace</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="#issues">Issues</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>DIN-101</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    ),
    user,
    userMenu,
  },
  play: async ({ canvas }) => {
    expect(canvas.getByText("DIN-101")).toBeVisible()
    expect(canvas.getByRole("button", { name: "Luyen Bui account menu" })).toBeVisible()
  },
})

export const MobileViewport = meta.story({
  name: "Mobile viewport",
  globals: {
    viewport: { value: "mobile" },
  },
  args: {
    breadcrumb: (
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#workspace">Workspace</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="#projects">Projects</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Orbit analytics redesign for enterprise workspace</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    ),
    user,
    userMenu,
  },
  play: async ({ canvas }) => {
    const account = canvas.getByRole("button", { name: "Luyen Bui account menu" })
    expect(account).toBeVisible()
    expect(account.getBoundingClientRect().right).toBeLessThanOrEqual(
      window.innerWidth,
    )
    expect(canvas.getByRole("button", { name: "Toggle Sidebar" })).toBeVisible()
    const breadcrumb = canvas.getByRole("navigation", { name: "breadcrumb" })
    expect(breadcrumb.getBoundingClientRect().height).toBeLessThanOrEqual(48)
    expect(breadcrumb.scrollWidth).toBeLessThanOrEqual(breadcrumb.clientWidth)
  },
})
