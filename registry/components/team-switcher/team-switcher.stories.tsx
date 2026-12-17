import {
  AudioWaveformIcon,
  CommandIcon,
  GalleryVerticalEndIcon,
} from "lucide-react"
import { expect, fn, screen, waitFor } from "storybook/test"

import { SidebarProvider } from "@/components/ui/sidebar"
import preview from "../../../.storybook/preview"
import { TeamSwitcher } from "./team-switcher"

const selectTeam = fn()
const addTeam = fn()

const teams = [
  { name: "Acme Inc", plan: "Enterprise", logo: <GalleryVerticalEndIcon /> },
  { name: "Acme Corp.", plan: "Startup", logo: <AudioWaveformIcon /> },
  { name: "Evil Corp.", plan: "Free", logo: <CommandIcon /> },
]

const meta = preview.meta({
  title: "Component/Application/Team Switcher",
  component: TeamSwitcher,
  decorators: [
    (Story) => (
      <SidebarProvider className="min-h-72">
        <div className="w-64">
          <Story />
        </div>
      </SidebarProvider>
    ),
  ],
})

export const Default = meta.story({
  args: {
    teams,
    onSelect: selectTeam,
    onAdd: addTeam,
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Acme Inc/i }))
    const menu = await screen.findByRole("menu")
    await waitFor(() => expect(menu).toBeVisible())
    expect(screen.getByText("Teams")).toBeVisible()
    await userEvent.click(
      screen.getByRole("menuitem", { name: /Acme Corp\./i }),
    )
    expect(selectTeam).toHaveBeenCalledOnce()
    expect(canvas.getByRole("button", { name: /Acme Corp\./i })).toBeVisible()
    await userEvent.click(canvas.getByRole("button", { name: /Acme Corp\./i }))
    await userEvent.click(
      await screen.findByRole("menuitem", { name: /Add team/i }),
    )
    expect(addTeam).toHaveBeenCalledOnce()
  },
})
