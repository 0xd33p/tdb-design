import preview from "../../../.storybook/preview"
import { Separator } from "./separator"

const meta = preview.meta({
  component: Separator,
  parameters: { layout: "centered" },
  args: {
    orientation: "horizontal",
  },
})

export const Default = meta.story({
  render: (args) => (
    <div className="w-72">
      <div className="space-y-1">
        <h4 className="text-sm font-medium">Radix Primitives</h4>
        <p className="text-sm text-muted-foreground">
          An open-source UI component library.
        </p>
      </div>
      <Separator {...args} className="my-4" />
      <p className="text-sm text-muted-foreground">
        Components are styled and accessible by default.
      </p>
    </div>
  ),
})

export const Vertical = meta.story({
  args: { orientation: "vertical" },
  render: (args) => (
    <div className="flex h-5 items-center gap-4 text-sm">
      <span>Documentation</span>
      <Separator {...args} />
      <span>Source</span>
      <Separator {...args} />
      <span>License</span>
    </div>
  ),
})
