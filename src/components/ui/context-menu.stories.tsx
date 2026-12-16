import preview from "../../../.storybook/preview"
import { expect, fireEvent, fn, screen, waitFor } from "storybook/test"
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "./context-menu"

const onCopyLink = fn()
const onBookmarksChange = fn()
const onThemeChange = fn()
const onSavePage = fn()

const meta = preview.meta({
  component: ContextMenu,
  parameters: { layout: "centered" },
})

export const Default = meta.story({
  render: () => (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-40 w-72 items-center justify-center rounded-2xl border border-dashed text-sm text-muted-foreground">
        Right click here
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem onClick={onCopyLink}>
          Copy Link
          <ContextMenuShortcut>⌘C</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>Open in New Tab</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuSub>
          <ContextMenuSubTrigger>More Tools</ContextMenuSubTrigger>
          <ContextMenuSubContent>
            <ContextMenuItem>Save Page As...</ContextMenuItem>
            <ContextMenuItem>Create Shortcut...</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
  play: async ({ canvas, userEvent }) => {
    onCopyLink.mockClear()
    await fireEvent.contextMenu(canvas.getByText("Right click here"), {
      clientX: 120,
      clientY: 80,
    })
    const menu = await screen.findByRole("menu")
    await waitFor(() => expect(menu).toBeVisible())
    await waitFor(() => expect(screen.getByText("⌘C")).toBeVisible())
    await userEvent.click(screen.getByRole("menuitem", { name: /copy link/i }))
    await expect(onCopyLink).toHaveBeenCalledTimes(1)
  },
})

export const SelectionItems = meta.story({
  render: () => (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-40 w-72 items-center justify-center rounded-2xl border border-dashed text-sm text-muted-foreground">
        Right click for options
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuCheckboxItem
          defaultChecked
          onCheckedChange={onBookmarksChange}
        >
          Show Bookmarks
        </ContextMenuCheckboxItem>
        <ContextMenuCheckboxItem>Show Full URLs</ContextMenuCheckboxItem>
        <ContextMenuSeparator />
        <ContextMenuRadioGroup
          defaultValue="system"
          onValueChange={onThemeChange}
        >
          <ContextMenuLabel>Theme</ContextMenuLabel>
          <ContextMenuRadioItem value="light">Light</ContextMenuRadioItem>
          <ContextMenuRadioItem value="dark">Dark</ContextMenuRadioItem>
          <ContextMenuRadioItem value="system">System</ContextMenuRadioItem>
        </ContextMenuRadioGroup>
      </ContextMenuContent>
    </ContextMenu>
  ),
  play: async ({ canvas, userEvent }) => {
    onBookmarksChange.mockClear()
    onThemeChange.mockClear()
    await fireEvent.contextMenu(canvas.getByText("Right click for options"), {
      clientX: 120,
      clientY: 80,
    })
    const bookmarks = await screen.findByRole("menuitemcheckbox", {
      name: "Show Bookmarks",
    })
    await waitFor(() => expect(bookmarks).toBeVisible())
    await expect(bookmarks).toHaveAttribute("aria-checked", "true")
    await userEvent.click(bookmarks)
    await expect(bookmarks).toHaveAttribute("aria-checked", "false")
    await expect(onBookmarksChange).toHaveBeenLastCalledWith(
      false,
      expect.anything(),
    )
    const dark = screen.getByRole("menuitemradio", { name: "Dark" })
    await userEvent.click(dark)
    await expect(dark).toHaveAttribute("aria-checked", "true")
    await expect(
      screen.getByRole("menuitemradio", { name: "System" }),
    ).toHaveAttribute("aria-checked", "false")
    await expect(onThemeChange).toHaveBeenLastCalledWith(
      "dark",
      expect.anything(),
    )
  },
})

export const Submenu = meta.story({
  render: () => (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-40 w-72 items-center justify-center rounded-2xl border border-dashed text-sm text-muted-foreground">
        Right click for tools
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuGroup>
          <ContextMenuLabel>Page</ContextMenuLabel>
          <ContextMenuItem>Back</ContextMenuItem>
          <ContextMenuItem>Reload</ContextMenuItem>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuSub>
          <ContextMenuSubTrigger openOnHover={false}>
            More Tools
          </ContextMenuSubTrigger>
          <ContextMenuSubContent>
            <ContextMenuItem onClick={onSavePage}>
              Save Page As...
            </ContextMenuItem>
            <ContextMenuItem>Create Shortcut...</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
      </ContextMenuContent>
    </ContextMenu>
  ),
  play: async ({ canvas, userEvent }) => {
    onSavePage.mockClear()
    await fireEvent.contextMenu(canvas.getByText("Right click for tools"), {
      clientX: 120,
      clientY: 80,
    })
    const menu = await screen.findByRole("menu")
    await waitFor(() => expect(menu).toBeVisible())
    await userEvent.click(screen.getByRole("menuitem", { name: /more tools/i }))
    const savePage = await screen.findByRole("menuitem", {
      name: /save page as/i,
    })
    await waitFor(() => expect(savePage).toBeVisible())
    await userEvent.click(savePage)
    await expect(onSavePage).toHaveBeenCalledTimes(1)
  },
})
