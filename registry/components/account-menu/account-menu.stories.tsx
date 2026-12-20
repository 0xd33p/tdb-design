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
    const avatar = trigger.querySelector<HTMLElement>('[data-slot="avatar"]')
    if (!avatar) throw new Error("Avatar not found")
    const triggerBox = trigger.getBoundingClientRect()
    const avatarBox = avatar.getBoundingClientRect()
    expect(triggerBox.width).toBe(avatarBox.width)
    expect(triggerBox.height).toBe(avatarBox.height)
    expect(triggerBox.left).toBe(avatarBox.left)
    expect(triggerBox.top).toBe(avatarBox.top)
    expect(avatarBox.height).toBe(32)
    const probe = document.createElement("span")
    probe.style.backgroundColor = "transparent"
    document.body.append(probe)
    const transparent = getComputedStyle(probe).backgroundColor
    probe.remove()
    await userEvent.hover(trigger)
    await waitFor(() =>
      expect(getComputedStyle(trigger).backgroundColor).toBe(transparent),
    )
    await userEvent.tab()
    expect(trigger).toHaveFocus()
    await waitFor(() =>
      expect(getComputedStyle(trigger).backgroundColor).toBe(transparent),
    )
    await userEvent.click(trigger)
    const menu = await screen.findByRole("menu")
    await waitFor(() => expect(menu).toBeVisible())
    expect(trigger).toHaveAttribute("aria-expanded", "true")
    expect(getComputedStyle(trigger).backgroundColor).toBe(transparent)
    expect(screen.getByText("m@example.com")).toBeVisible()
    await userEvent.click(
      await screen.findByRole("menuitem", { name: "Log out" }),
    )
    expect(logoutClick).toHaveBeenCalledOnce()
  },
})

export const Fallback = meta.story({
  args: {
    user: { name: "shadcn", email: "m@example.com", avatar: "" },
    items: [],
  },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", {
      name: "shadcn account menu",
    })
    await userEvent.click(trigger)
    const menu = await screen.findByRole("menu")
    await waitFor(() => expect(menu).toBeVisible())
    const avatar = menu.querySelector<HTMLElement>('[data-slot="avatar"]')
    const fallback = menu.querySelector<HTMLElement>(
      '[data-slot="avatar-fallback"]',
    )
    if (!avatar || !fallback) throw new Error("Avatar fallback not found")
    expect(fallback).toBeVisible()
    const radius = getComputedStyle(avatar).borderTopLeftRadius
    expect(getComputedStyle(fallback).borderTopLeftRadius).toBe(radius)
    expect(getComputedStyle(avatar, "::after").borderTopLeftRadius).toBe(radius)
  },
})
