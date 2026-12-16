import preview from "../../../.storybook/preview"
import { Skeleton } from "./skeleton"

const meta = preview.meta({
  component: Skeleton,
  parameters: { layout: "centered" },
  args: {
    className: "h-5 w-48",
  },
})

export const Default = meta.story()

export const LoadingCard = meta.story({
  render: () => (
    <div
      className="w-80 rounded-2xl border p-6"
      role="status"
      aria-busy="true"
      aria-label="Loading card"
    >
      <Skeleton className="mb-4 h-40 w-full rounded-xl" />
      <Skeleton className="mb-2 h-4 w-2/3" />
      <Skeleton className="mb-4 h-4 w-full" />
      <div className="flex items-center gap-3">
        <Skeleton className="size-10 rounded-full" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-3 w-16" />
        </div>
      </div>
    </div>
  ),
})

export const LoadingProfile = meta.story({
  render: () => (
    <div
      className="flex w-80 items-center gap-4 rounded-2xl border p-6"
      role="status"
      aria-busy="true"
      aria-label="Loading profile"
    >
      <Skeleton className="size-14 rounded-full" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-3 w-48" />
        <Skeleton className="h-3 w-24" />
      </div>
    </div>
  ),
})
