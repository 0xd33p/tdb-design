import { BellIcon, CircleUserRoundIcon, CreditCardIcon, LogOutIcon } from "lucide-react"
import { expect, fn, screen, waitFor } from "storybook/test"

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
    const radius = getComputedStyle(avatar).borderTopLeftRadius
    expect(getComputedStyle(avatar).filter).not.toContain("grayscale")
    expect(getComputedStyle(avatar, "::after").borderTopLeftRadius).toBe(radius)
    await waitFor(() => {
      const image = trigger.querySelector<HTMLElement>(
        '[data-slot="avatar-image"]',
      )
      if (!image) throw new Error("Avatar image not found")
      expect(getComputedStyle(image).borderTopLeftRadius).toBe(radius)
    })
    await userEvent.click(trigger)
    await userEvent.click(await screen.findByRole("menuitem", { name: "Log out" }))
    expect(logoutClick).toHaveBeenCalledOnce()
  },
})

export const Fallback = meta.story({
  args: {
    user: { name: "shadcn", email: "m@example.com", avatar: "" },
    items: [],
  },
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole("button", { name: /shadcn/i })
    const avatar = trigger.querySelector<HTMLElement>('[data-slot="avatar"]')
    const fallback = trigger.querySelector<HTMLElement>(
      '[data-slot="avatar-fallback"]',
    )
    if (!avatar || !fallback) throw new Error("Avatar fallback not found")
    const radius = getComputedStyle(avatar).borderTopLeftRadius
    expect(getComputedStyle(fallback).borderTopLeftRadius).toBe(radius)
    expect(getComputedStyle(avatar, "::after").borderTopLeftRadius).toBe(radius)
  },
})
