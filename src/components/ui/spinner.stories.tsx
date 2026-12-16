import preview from "../../../.storybook/preview"
import { Spinner } from "./spinner"

const meta = preview.meta({
  component: Spinner,
  parameters: { layout: "centered" },
})

export const Default = meta.story()

export const Sizes = meta.story({
  render: () => (
    <div className="flex items-center gap-4">
      <Spinner className="size-3" aria-label="Loading small" />
      <Spinner aria-label="Loading default" />
      <Spinner className="size-6" aria-label="Loading medium" />
      <Spinner className="size-8" aria-label="Loading large" />
    </div>
  ),
})

export const Labeled = meta.story({
  render: () => (
    <div className="flex items-center gap-2 text-sm text-muted-foreground">
      <Spinner aria-label="Loading projects" />
      <span>Loading projects…</span>
    </div>
  ),
})
