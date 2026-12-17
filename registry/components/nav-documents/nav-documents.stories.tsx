import { DatabaseIcon, FileChartColumnIcon, FileIcon, FolderIcon, ShareIcon, Trash2Icon } from "lucide-react"
import { expect, fn, screen } from "storybook/test"

import { SidebarProvider } from "@/components/ui/sidebar"
import preview from "../../../.storybook/preview"
import { NavDocuments } from "./nav-documents"

const openClick = fn()

const meta = preview.meta({
  title: "Component/Application/Nav Documents",
  component: NavDocuments,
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
    label: "Documents",
    moreLabel: "More",
    actions: [
      { label: "Open", icon: <FolderIcon />, onClick: openClick },
      { label: "Share", icon: <ShareIcon /> },
      { label: "Delete", icon: <Trash2Icon />, destructive: true, separatorBefore: true },
    ],
    items: [
      { name: "Data Library", url: "#data-library", icon: <DatabaseIcon /> },
      { name: "Reports", url: "#reports", icon: <FileChartColumnIcon /> },
      { name: "Word Assistant", url: "#word-assistant", icon: <FileIcon /> },
    ],
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getAllByRole("button", { name: "More" })[0])
    await userEvent.click(await screen.findByRole("menuitem", { name: "Open" }))
    expect(openClick).toHaveBeenCalledOnce()
  },
})

export const WithoutActions = meta.story({
  name: "Without Actions",
  args: {
    label: "Documents",
    moreLabel: "More",
    actions: [],
    items: [
      { name: "Data Library", url: "#data-library", icon: <DatabaseIcon /> },
      { name: "Reports", url: "#reports", icon: <FileChartColumnIcon /> },
    ],
  },
  play: async ({ canvas }) => {
    expect(canvas.getByRole("link", { name: "Data Library" })).toBeVisible()
    expect(canvas.getAllByRole("button", { name: "More" })).toHaveLength(1)
  },
})
