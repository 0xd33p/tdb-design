import {
  BellIcon,
  CircleUserRoundIcon,
  CreditCardIcon,
  LogOutIcon,
} from "lucide-react"
import { expect, fn, screen, waitFor } from "storybook/test"

import preview from "../../../.storybook/preview"
import { AccountMenu } from "./account-menu"

const logoutClick = fn()
const avatar = "/shadcn.jpg"

const meta = preview.meta({
  title: "Component/Application/Account Menu",
  component: AccountMenu,
})

export const Default = meta.story({
  args: {
    user: { name: "shadcn", email: "m@example.com", avatar },
    items: [
      { label: "Account", icon: <CircleUserRoundIcon /> },
      { label: "Billing", icon: <CreditCardIcon /> },
      { label: "Notifications", icon: <BellIcon /> },
      {
        label: "Log out",
        icon: <LogOutIcon />,
        separatorBefore: true,
        onClick: logoutClick,
      },
    ],
  },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", {
      name: "shadcn account menu",
    })
    const avatar = trigger.querySelector('[data-slot="avatar"]')
    expect(avatar?.getBoundingClientRect().height).toBe(32)
    await userEvent.click(trigger)
    const menu = await screen.findByRole("menu")
    await waitFor(() => expect(menu).toBeVisible())
    expect(screen.getByText("m@example.com")).toBeVisible()
    await userEvent.click(
      await screen.findByRole("menuitem", { name: "Log out" }),
    )
    expect(logoutClick).toHaveBeenCalledOnce()
  },
})
