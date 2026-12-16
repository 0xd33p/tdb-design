import preview from "../../../.storybook/preview"
import { Kbd, KbdGroup } from "./kbd"

const meta = preview.meta({
  component: Kbd,
  parameters: { layout: "centered" },
  args: {
    children: "K",
  },
})

export const Default = meta.story()

export const KeyCombination = meta.story({
  render: () => (
    <KbdGroup>
      <Kbd>Ctrl</Kbd>
      <Kbd>K</Kbd>
    </KbdGroup>
  ),
})

export const ShortcutList = meta.story({
  render: () => (
    <div className="grid w-64 gap-3 text-sm">
      <div className="flex items-center justify-between gap-6">
        <span>Search</span>
        <KbdGroup>
          <Kbd>Ctrl</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </div>
      <div className="flex items-center justify-between gap-6">
        <span>Save</span>
        <KbdGroup>
          <Kbd>Ctrl</Kbd>
          <Kbd>S</Kbd>
        </KbdGroup>
      </div>
      <div className="flex items-center justify-between gap-6">
        <span>Close</span>
        <Kbd>Escape</Kbd>
      </div>
    </div>
  ),
})
