import { BellIcon, CircleUserRoundIcon, CreditCardIcon, LogOutIcon } from "lucide-react"
import { expect, fn, screen } from "storybook/test"

import { SidebarProvider } from "@/components/ui/sidebar"
import preview from "../../../.storybook/preview"
import { NavUser } from "./nav-user"

const logoutClick = fn()
const avatar = "/shadcn.jpg"

const meta = preview.meta({
  title: "Component/Application/Nav User",
  component: NavUser,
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
    user: { name: "shadcn", email: "m@example.com", avatar },
    items: [
      { label: "Account", icon: <CircleUserRoundIcon /> },
      { label: "Billing", icon: <CreditCardIcon /> },
      { label: "Notifications", icon: <BellIcon /> },
      { label: "Log out", icon: <LogOutIcon />, separatorBefore: true, onClick: logoutClick },
    ],
  },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: /shadcn/i })
    const avatar = trigger.querySelector<HTMLElement>('[data-slot="avatar"]')
    if (!avatar) throw new Error("Avatar not found")
    expect(getComputedStyle(avatar).filter).not.toContain("grayscale")
    await userEvent.click(trigger)
    await userEvent.click(await screen.findByRole("menuitem", { name: "Log out" }))
    expect(logoutClick).toHaveBeenCalledOnce()
  },
})
