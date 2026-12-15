import { CircleHelpIcon, SearchIcon, Settings2Icon } from "lucide-react"

import { SidebarProvider } from "@/components/ui/sidebar"
import preview from "../../../.storybook/preview"
import { NavSecondary } from "./nav-secondary"

const meta = preview.meta({
  title: "Component/Application/Nav Secondary",
  component: NavSecondary,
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
      { title: "Settings", url: "#settings", icon: <Settings2Icon /> },
      { title: "Get Help", url: "#help", icon: <CircleHelpIcon /> },
      { title: "Search", url: "#search", icon: <SearchIcon /> },
    ],
  },
})
