import preview from "../../../.storybook/preview"
import { expect, fn, screen, waitFor } from "storybook/test"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "./navigation-menu"

const onNavigate = fn()

const meta = preview.meta({
  component: NavigationMenu,
  parameters: { layout: "centered" },
})

export const Default = meta.story({
  render: () => (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem value="products">
          <NavigationMenuTrigger>Products</NavigationMenuTrigger>
          <NavigationMenuContent className="grid w-72 grid-cols-1 gap-1">
            <NavigationMenuLink
              href="#analytics"
              onClick={(event) => {
                event.preventDefault()
                onNavigate()
              }}
            >
              Analytics
            </NavigationMenuLink>
            <NavigationMenuLink href="#commerce">Commerce</NavigationMenuLink>
            <NavigationMenuLink href="#marketing">Marketing</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="resources">
          <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
          <NavigationMenuContent className="grid w-56 grid-cols-1 gap-1">
            <NavigationMenuLink href="#docs">Documentation</NavigationMenuLink>
            <NavigationMenuLink href="#guides">Guides</NavigationMenuLink>
            <NavigationMenuLink href="#community">Community</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#pricing" active>
            Pricing
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  ),
  play: async ({ canvas, userEvent }) => {
    onNavigate.mockClear()
    const trigger = canvas.getByRole("button", { name: "Products" })
    await userEvent.click(trigger)
    const analytics = await screen.findByRole("link", { name: "Analytics" })
    await waitFor(() => expect(analytics).toBeVisible())
    await waitFor(() =>
      expect(trigger).toHaveAttribute("aria-expanded", "true"),
    )
    await userEvent.click(analytics)
    await expect(onNavigate).toHaveBeenCalledTimes(1)
  },
})

export const DisabledTrigger = meta.story({
  render: () => (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem value="products">
          <NavigationMenuTrigger disabled>Products</NavigationMenuTrigger>
          <NavigationMenuContent className="w-56">
            <NavigationMenuLink href="#analytics">Analytics</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#pricing" active>
            Pricing
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("button", { name: "Products" }),
    ).toHaveAttribute("aria-disabled", "true")
  },
})
