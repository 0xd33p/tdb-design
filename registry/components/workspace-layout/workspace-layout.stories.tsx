import type { ReactNode } from "react"
import {
  CircleDotIcon,
  CirclePlusIcon,
  FolderIcon,
  LayoutDashboardIcon,
  ListIcon,
  Settings2Icon,
} from "lucide-react"
import { expect } from "storybook/test"

import { Button } from "@/components/ui/button"
import preview from "../../../.storybook/preview"
import {
  expectWorkspaceInternalScroll,
  expectWorkspaceMobileDocumentScroll,
  expectWorkspaceViewportLocked,
} from "../../../.storybook/workspace-layout"
import { AppSidebar } from "@/registry/components/app-sidebar/app-sidebar"
import { SiteHeader } from "@/registry/components/site-header/site-header"
import { WorkspaceLayout } from "./workspace-layout"

const meta = preview.meta({
  title: "Component/Application/Workspace Layout",
  component: WorkspaceLayout,
  parameters: {
    layout: "fullscreen",
  },
})

function sidebar() {
  return (
    <AppSidebar
      variant="inset"
      brand={{
        name: "Acme Inc.",
        url: "#workspace",
        icon: <LayoutDashboardIcon className="size-5!" />,
      }}
      navMain={{
        items: [
          {
            title: "Dashboard",
            url: "#dashboard",
            icon: <LayoutDashboardIcon />,
            isActive: true,
          },
          { title: "Issues", url: "#issues", icon: <CircleDotIcon /> },
          { title: "Projects", url: "#projects", icon: <FolderIcon /> },
          { title: "Views", url: "#views", icon: <ListIcon /> },
        ],
      }}
      navSecondary={{
        items: [
          { title: "Settings", url: "#settings", icon: <Settings2Icon /> },
        ],
      }}
      user={{
        name: "Luyen Bui",
        email: "luyen@example.com",
        avatar: "/avatars/person-1.webp",
      }}
      userMenu={[{ label: "Account", icon: <Settings2Icon /> }]}
      rail
    />
  )
}

function longContent() {
  return (
    <div className="@container/main flex flex-col gap-4 p-4 md:p-6">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-base font-medium">Workspace content</h2>
        <span className="text-xs text-muted-foreground">
          Scrolls inside the content area
        </span>
      </div>
      <div className="overflow-x-auto">
        <div className="flex w-[72rem] gap-3">
          {Array.from({ length: 5 }, (_, index) => (
            <div
              key={index}
              className="w-56 shrink-0 rounded-xl border border-border bg-card p-4 text-sm"
            >
              <button type="button" className="font-medium">
                Board column {index + 1}
              </button>
              <p className="text-muted-foreground">
                Horizontal content stays inside its own scroller.
              </p>
            </div>
          ))}
        </div>
      </div>
      <ul className="flex flex-col gap-3">
        {Array.from({ length: 32 }, (_, index) => (
          <li
            key={index}
            className="rounded-xl border border-border bg-card p-4 text-sm"
          >
            <p className="font-medium">Row {index + 1}</p>
            <p className="text-muted-foreground">
              Content is managed by the workspace scroll area.
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}

function workspace(content: ReactNode = longContent()) {
  return (
    <WorkspaceLayout
      sidebar={sidebar()}
      header={
        <SiteHeader
          title="Workspace"
          actions={
            <Button type="button" size="sm">
              <CirclePlusIcon />
              New issue
            </Button>
          }
        />
      }
    >
      {content}
    </WorkspaceLayout>
  )
}

export const Default = meta.story({
  render: () => workspace(),
  play: async ({ canvas }) => {
    expect(
      canvas.getByRole("heading", { name: "Workspace", level: 1 }),
    ).toBeVisible()
    expect(canvas.getByText("Workspace content")).toBeVisible()
    expect(canvas.getByText("Row 32")).toBeInTheDocument()
  },
})

export const DesktopViewport = meta.story({
  name: "Desktop viewport",
  globals: {
    viewport: { value: "desktop" },
  },
  render: () => workspace(),
  play: async () => {
    await expectWorkspaceInternalScroll()
  },
})

export const TabletViewport = meta.story({
  name: "Tablet viewport",
  globals: {
    viewport: { value: "tablet" },
  },
  render: () => workspace(),
  play: async () => {
    await expectWorkspaceInternalScroll()
  },
})

export const MobileDocumentScroll = meta.story({
  name: "Mobile document scroll",
  globals: {
    viewport: { value: "mobile" },
  },
  render: () => workspace(),
  play: async () => {
    await expectWorkspaceMobileDocumentScroll()
  },
})

export const ShortContent = meta.story({
  name: "Short content",
  globals: {
    viewport: { value: "desktop" },
  },
  render: () =>
    workspace(
      <div className="p-4 md:p-6">
        <p className="text-sm">Short workspace content</p>
      </div>,
    ),
  play: async () => {
    const viewport = expectWorkspaceViewportLocked()
    expect(viewport.scrollHeight).toBeLessThanOrEqual(viewport.clientHeight + 1)
  },
})
