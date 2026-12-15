import type { CSSProperties } from "react"
import { expect } from "storybook/test"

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
    await userEvent.click(canvas.getByRole("button", { name: "Toggle Sidebar" }))
    expect(document.cookie).toContain("sidebar_state=false")
  },
})
