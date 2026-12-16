import preview from "../../../.storybook/preview"
import { expect, fn, screen, waitFor } from "storybook/test"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "./command"

const onSelect = fn()
const onDialogSelect = fn()

function CommandBody({ onSelectItem }: { onSelectItem: () => void }) {
  return (
    <>
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem onSelect={onSelectItem}>
            Calendar
            <CommandShortcut>⌘C</CommandShortcut>
          </CommandItem>
          <CommandItem>
            New email
            <CommandShortcut>⌘N</CommandShortcut>
          </CommandItem>
          <CommandItem>
            Search docs
            <CommandShortcut>⌘K</CommandShortcut>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Settings">
          <CommandItem onSelect={onSelectItem}>
            Profile
            <CommandShortcut>⌘P</CommandShortcut>
          </CommandItem>
          <CommandItem>
            Billing
            <CommandShortcut>⌘B</CommandShortcut>
          </CommandItem>
          <CommandItem disabled>Sign out</CommandItem>
        </CommandGroup>
      </CommandList>
    </>
  )
}

const meta = preview.meta({
  component: Command,
  parameters: { layout: "centered" },
})

export const Default = meta.story({
  render: () => (
    <div className="w-[420px] overflow-hidden rounded-4xl border bg-popover shadow-sm">
      <Command>
        <CommandBody onSelectItem={onSelect} />
      </Command>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    onSelect.mockClear()
    const input = canvas.getByPlaceholderText("Type a command or search...")
    await userEvent.type(input, "calendar")
    await expect(canvas.queryByText("New email")).not.toBeInTheDocument()
    await userEvent.click(canvas.getByRole("option", { name: /calendar/i }))
    await expect(onSelect).toHaveBeenCalledTimes(1)
  },
})

export const Empty = meta.story({
  render: () => (
    <div className="w-[420px] overflow-hidden rounded-4xl border bg-popover shadow-sm">
      <Command>
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
        </CommandList>
      </Command>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByPlaceholderText("Type a command or search...")
    await userEvent.type(input, "zzzz")
    await expect(await canvas.findByText("No results found.")).toBeVisible()
  },
})

export const Dialog = meta.story({
  render: () => (
    <CommandDialog defaultOpen>
      <Command>
        <CommandBody onSelectItem={onDialogSelect} />
      </Command>
    </CommandDialog>
  ),
  play: async ({ userEvent }) => {
    onDialogSelect.mockClear()
    const dialog = await screen.findByRole("dialog")
    await waitFor(() => expect(dialog).toBeVisible())
    const input = await screen.findByPlaceholderText(
      "Type a command or search...",
    )
    await waitFor(() => expect(input).toBeVisible())
    await userEvent.type(input, "profile")
    await waitFor(() =>
      expect(screen.queryByText("Calendar")).not.toBeInTheDocument(),
    )
    const profile = screen.getByRole("option", { name: /profile/i })
    await waitFor(() => expect(profile).toBeVisible())
    await userEvent.click(profile)
    await waitFor(() => expect(onDialogSelect).toHaveBeenCalledTimes(1))
  },
})
