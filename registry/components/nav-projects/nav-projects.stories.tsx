import {
  FolderIcon,
  ForwardIcon,
  FrameIcon,
  MapIcon,
  PieChartIcon,
  Trash2Icon,
} from "lucide-react"
import { expect, fn, screen } from "storybook/test"

import { SidebarProvider } from "@/components/ui/sidebar"
import preview from "../../../.storybook/preview"
import { NavProjects } from "./nav-projects"

const viewProject = fn()

const meta = preview.meta({
  title: "Component/Application/Nav Projects",
  component: NavProjects,
  decorators: [
    (Story) => (
      <SidebarProvider className="min-h-80">
        <div className="w-64">
          <Story />
        </div>
      </SidebarProvider>
    ),
  ],
})

export const Default = meta.story({
  args: {
    items: [
      { name: "Design Engineering", url: "#design", icon: <FrameIcon /> },
      { name: "Sales & Marketing", url: "#sales", icon: <PieChartIcon /> },
      { name: "Travel", url: "#travel", icon: <MapIcon /> },
    ],
    actions: [
      { label: "View Project", icon: <FolderIcon />, onClick: viewProject },
      { label: "Share Project", icon: <ForwardIcon /> },
      {
        label: "Delete Project",
        icon: <Trash2Icon />,
        destructive: true,
        separatorBefore: true,
      },
    ],
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getAllByRole("button", { name: "More" })[0])
    await userEvent.click(
      await screen.findByRole("menuitem", { name: "View Project" }),
    )
    expect(viewProject).toHaveBeenCalledOnce()
  },
})

export const Minimal = meta.story({
  args: {
    items: [
      { name: "Design Engineering", url: "#design", icon: <FrameIcon /> },
      { name: "Travel", url: "#travel", icon: <MapIcon /> },
    ],
  },
  play: async ({ canvas }) => {
    expect(canvas.getByText("Projects")).toBeVisible()
    expect(canvas.getAllByRole("button", { name: "More" })).toHaveLength(1)
  },
})
