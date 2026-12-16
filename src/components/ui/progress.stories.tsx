import preview from "../../../.storybook/preview"
import { Progress, ProgressLabel, ProgressValue } from "./progress"

const meta = preview.meta({
  component: Progress,
  parameters: { layout: "centered" },
  args: {
    value: 40,
  },
})

export const Default = meta.story({
  render: (args) => (
    <Progress {...args} className="w-72">
      <ProgressLabel>Uploading project files</ProgressLabel>
      <ProgressValue />
    </Progress>
  ),
})

export const Empty = meta.story({
  args: {
    value: 0,
  },
  render: (args) => (
    <Progress {...args} className="w-72">
      <ProgressLabel>Waiting to start</ProgressLabel>
      <ProgressValue />
    </Progress>
  ),
})

export const Complete = meta.story({
  args: {
    value: 100,
  },
  render: (args) => (
    <Progress {...args} className="w-72">
      <ProgressLabel>Import complete</ProgressLabel>
      <ProgressValue />
    </Progress>
  ),
})

export const Indeterminate = meta.story({
  render: () => (
    <Progress value={null} className="w-72">
      <ProgressLabel>Syncing workspace</ProgressLabel>
      <ProgressValue>{() => "Working"}</ProgressValue>
    </Progress>
  ),
})
