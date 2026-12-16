import preview from "../../../.storybook/preview"
import { expect, fn, screen, waitFor } from "storybook/test"
import { Button } from "./button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "./dropdown-menu"

const onProfileSelect = fn()
const onPrefsChange = fn()
const onThemeChange = fn()
const onInvite = fn()

const meta = preview.meta({
  component: DropdownMenu,
  parameters: { layout: "centered" },
})

export const Default = meta.story({
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        Open menu
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuItem onClick={onProfileSelect}>
            Profile
            <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            Billing
            <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            Settings
            <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem defaultChecked>
          Show Bookmarks
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem>Show Full URLs</DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup defaultValue="system">
          <DropdownMenuLabel>Theme</DropdownMenuLabel>
          <DropdownMenuRadioItem value="light">Light</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="dark">Dark</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="system">System</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>Invite users</DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem onClick={onInvite}>
              Email
              <DropdownMenuShortcut>⇧⌘E</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>Message</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
  play: async ({ canvas, userEvent }) => {
    onProfileSelect.mockClear()
    await userEvent.click(canvas.getByRole("button", { name: "Open menu" }))
    const menu = await screen.findByRole("menu")
    await waitFor(() => expect(menu).toBeVisible())
    await waitFor(() => expect(screen.getByText("⇧⌘P")).toBeVisible())
    await userEvent.click(screen.getByRole("menuitem", { name: /profile/i }))
    await expect(onProfileSelect).toHaveBeenCalledTimes(1)
  },
})

export const SelectionItems = meta.story({
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        Preferences
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel>View</DropdownMenuLabel>
          <DropdownMenuCheckboxItem
            defaultChecked
            onCheckedChange={onPrefsChange}
          >
            Show Bookmarks
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem>Show Full URLs</DropdownMenuCheckboxItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup
          defaultValue="light"
          onValueChange={onThemeChange}
        >
          <DropdownMenuLabel>Theme</DropdownMenuLabel>
          <DropdownMenuRadioItem value="light">Light</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="dark">Dark</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
  play: async ({ canvas, userEvent }) => {
    onPrefsChange.mockClear()
    onThemeChange.mockClear()
    await userEvent.click(canvas.getByRole("button", { name: "Preferences" }))
    const bookmarks = await screen.findByRole("menuitemcheckbox", {
      name: "Show Bookmarks",
    })
    await waitFor(() => expect(bookmarks).toBeVisible())
    await expect(bookmarks).toHaveAttribute("aria-checked", "true")
    await userEvent.click(bookmarks)
    await expect(bookmarks).toHaveAttribute("aria-checked", "false")
    await expect(onPrefsChange).toHaveBeenLastCalledWith(
      false,
      expect.anything(),
    )
    const dark = screen.getByRole("menuitemradio", { name: "Dark" })
    await userEvent.click(dark)
    await expect(dark).toHaveAttribute("aria-checked", "true")
    await expect(
      screen.getByRole("menuitemradio", { name: "Light" }),
    ).toHaveAttribute("aria-checked", "false")
    await expect(onThemeChange).toHaveBeenLastCalledWith(
      "dark",
      expect.anything(),
    )
  },
})

export const Submenu = meta.story({
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        Invite
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger openOnHover={false}>
            Invite users
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem onClick={onInvite}>
              Email
              <DropdownMenuShortcut>⇧⌘E</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>Message</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
  play: async ({ canvas, userEvent }) => {
    onInvite.mockClear()
    await userEvent.click(canvas.getByRole("button", { name: "Invite" }))
    const menu = await screen.findByRole("menu")
    await waitFor(() => expect(menu).toBeVisible())
    await userEvent.click(
      screen.getByRole("menuitem", { name: /invite users/i }),
    )
    const email = await screen.findByRole("menuitem", { name: /email/i })
    await waitFor(() => expect(email).toBeVisible())
    await userEvent.click(email)
    await expect(onInvite).toHaveBeenCalledTimes(1)
  },
})
