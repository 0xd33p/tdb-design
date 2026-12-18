import type { CSSProperties } from "react"
import { CirclePlusIcon } from "lucide-react"
import { expect } from "storybook/test"

import { Button } from "@/components/ui/button"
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
    title: "Documents",
  },
  play: async ({ canvas, userEvent }) => {
    expect(canvas.queryByRole("separator")).toBeNull()
    await userEvent.click(canvas.getByRole("button", { name: "Toggle Sidebar" }))
    expect(document.cookie).toContain("sidebar_state=false")
  },
})

export const HeaderAction = meta.story({
  name: "With action",
  args: {
    title: "Issues",
    actions: (
      <Button type="button" size="sm">
        <CirclePlusIcon />
        New issue
      </Button>
    ),
  },
  play: async ({ canvas }) => {
    const action = canvas.getByRole("button", { name: "New issue" })
    expect(action).toBeVisible()
    expect(action.closest("header")).not.toBeNull()
  },
})

export const BreadcrumbHeader = meta.story({
  name: "Breadcrumb",
  args: {
    breadcrumb: (
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem className="hidden md:block">
            <BreadcrumbLink href="#application">
              Build Your Application
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator className="hidden md:block" />
          <BreadcrumbItem>
            <BreadcrumbPage>Data Fetching</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    ),
  },
  play: async ({ canvas }) => {
    expect(
      canvas.getByRole("navigation", { name: "breadcrumb" }),
    ).toBeVisible()
    expect(canvas.getByText("Build Your Application")).toBeInTheDocument()
    expect(canvas.getByText("Data Fetching")).toBeVisible()
  },
})
