import { BellIcon, CircleUserRoundIcon, CreditCardIcon, LogOutIcon } from "lucide-react"
import { expect, fn, screen } from "storybook/test"

import { SidebarProvider } from "@/components/ui/sidebar"
import preview from "../../../.storybook/preview"
import { NavUser } from "./nav-user"

const logoutClick = fn()
const avatar =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32'/%3E"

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
    await userEvent.click(canvas.getByRole("button", { name: /shadcn/i }))
    await userEvent.click(await screen.findByRole("menuitem", { name: "Log out" }))
    expect(logoutClick).toHaveBeenCalledOnce()
  },
})
