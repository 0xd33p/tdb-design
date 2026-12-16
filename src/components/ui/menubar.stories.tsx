import preview from "../../../.storybook/preview"
import { expect, fn, screen, waitFor } from "storybook/test"
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "./menubar"

const onNewWindow = fn()
const onExportPdf = fn()

const meta = preview.meta({
  component: Menubar,
  parameters: { layout: "centered" },
})

export const Default = meta.story({
  render: () => (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem onClick={onNewWindow}>
            New Window
            <MenubarShortcut>⌘N</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Open...
            <MenubarShortcut>⌘O</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarSub>
            <MenubarSubTrigger>Export</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>PDF</MenubarItem>
              <MenubarItem>PNG</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSeparator />
          <MenubarItem variant="destructive">Close Window</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Edit</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            Undo
            <MenubarShortcut>⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Redo
            <MenubarShortcut>⇧⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>Cut</MenubarItem>
          <MenubarItem>Copy</MenubarItem>
          <MenubarItem>Paste</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarCheckboxItem defaultChecked>Show Sidebar</MenubarCheckboxItem>
          <MenubarSeparator />
          <MenubarRadioGroup defaultValue="comfortable">
            <MenubarLabel>Density</MenubarLabel>
            <MenubarRadioItem value="compact">Compact</MenubarRadioItem>
            <MenubarRadioItem value="comfortable">Comfortable</MenubarRadioItem>
          </MenubarRadioGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  ),
  play: async ({ canvas, userEvent }) => {
    onNewWindow.mockClear()
    await userEvent.click(canvas.getByRole("menuitem", { name: "File" }))
    const menu = await screen.findByRole("menu")
    await waitFor(() => expect(menu).toBeVisible())
    await waitFor(() => expect(screen.getByText("⌘N")).toBeVisible())
    await userEvent.click(screen.getByRole("menuitem", { name: /new window/i }))
    await expect(onNewWindow).toHaveBeenCalledTimes(1)
  },
})

export const Submenu = meta.story({
  render: () => (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>New Tab</MenubarItem>
          <MenubarSeparator />
          <MenubarSub>
            <MenubarSubTrigger openOnHover={false}>Export</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem onClick={onExportPdf}>
                PDF
                <MenubarShortcut>⇧⌘P</MenubarShortcut>
              </MenubarItem>
              <MenubarItem>PNG</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Help</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Documentation</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  ),
  play: async ({ canvas, userEvent }) => {
    onExportPdf.mockClear()
    await userEvent.click(canvas.getByRole("menuitem", { name: "File" }))
    const menu = await screen.findByRole("menu")
    await waitFor(() => expect(menu).toBeVisible())
    await userEvent.click(screen.getByRole("menuitem", { name: /export/i }))
    const pdf = await screen.findByRole("menuitem", { name: /pdf/i })
    await waitFor(() => expect(pdf).toBeVisible())
    await userEvent.click(pdf)
    await expect(onExportPdf).toHaveBeenCalledTimes(1)
  },
})

export const Disabled = meta.story({
  render: () => (
    <Menubar disabled>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>New Window</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("menuitem", { name: "File" })).toBeDisabled()
  },
})
