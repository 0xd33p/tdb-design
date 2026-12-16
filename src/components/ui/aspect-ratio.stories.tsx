import preview from "../../../.storybook/preview"
import { AspectRatio } from "./aspect-ratio"

const meta = preview.meta({
  component: AspectRatio,
  parameters: { layout: "centered" },
  args: {
    ratio: 16 / 9,
  },
})

export const Default = meta.story({
  render: (args) => (
    <AspectRatio
      {...args}
      className="w-80 overflow-hidden rounded-xl border bg-muted"
    >
      <div className="flex size-full items-center justify-center text-sm font-medium text-muted-foreground">
        16:9
      </div>
    </AspectRatio>
  ),
})

export const Square = meta.story({
  args: { ratio: 1 },
  render: (args) => (
    <AspectRatio
      {...args}
      className="w-48 overflow-hidden rounded-xl border bg-muted"
    >
      <div className="flex size-full items-center justify-center text-sm font-medium text-muted-foreground">
        1:1
      </div>
    </AspectRatio>
  ),
})

export const Portrait = meta.story({
  args: { ratio: 3 / 4 },
  render: (args) => (
    <AspectRatio
      {...args}
      className="w-48 overflow-hidden rounded-xl border bg-muted"
    >
      <div className="flex size-full items-center justify-center text-sm font-medium text-muted-foreground">
        3:4
      </div>
    </AspectRatio>
  ),
})
