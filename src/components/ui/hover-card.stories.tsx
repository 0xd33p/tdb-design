import type { ComponentProps } from "react"
import preview from "../../../.storybook/preview"
import { expect, fn, screen, waitFor } from "storybook/test"

import { HoverCard, HoverCardContent, HoverCardTrigger } from "./hover-card"

const meta = preview.meta({
  component: HoverCard,
  parameters: { layout: "centered" },
})

type ProfilePreviewProps = Pick<
  ComponentProps<typeof HoverCard>,
  "defaultOpen" | "onOpenChange"
>

function ProfileCard() {
  return (
    <HoverCardContent>
      <div className="flex gap-3">
        <div className="flex size-10 items-center justify-center rounded-full bg-muted text-sm font-medium">
          JD
        </div>
        <div className="space-y-0.5">
          <p className="font-medium">Jane Doe</p>
          <p className="text-muted-foreground">@janedoe</p>
        </div>
      </div>
      <p className="mt-3 text-muted-foreground">
        Product designer focused on design systems and accessible interfaces.
      </p>
      <div className="mt-3 flex gap-4 text-xs text-muted-foreground">
        <span>
          <strong className="text-foreground">128</strong> following
        </span>
        <span>
          <strong className="text-foreground">2.4k</strong> followers
        </span>
      </div>
    </HoverCardContent>
  )
}

function ProfilePreview(props: ProfilePreviewProps) {
  return (
    <HoverCard {...props}>
      <HoverCardTrigger
        href="#jane-doe"
        delay={0}
        closeDelay={0}
        className="text-sm font-medium underline underline-offset-4"
      >
        @janedoe
      </HoverCardTrigger>
      <ProfileCard />
    </HoverCard>
  )
}

export const Default = meta.story({
  args: {
    onOpenChange: fn(),
  },
  render: (args) => <ProfilePreview {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole("link", { name: "@janedoe" }))
    const bio = await screen.findByText(
      "Product designer focused on design systems and accessible interfaces.",
    )
    await waitFor(() => expect(bio).toBeVisible())
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      true,
      expect.anything(),
    )
  },
})

export const Open = meta.story({
  args: {
    defaultOpen: true,
  },
  render: (args) => <ProfilePreview {...args} />,
})

export const SideRight = meta.story({
  args: {
    defaultOpen: true,
  },
  render: (args) => (
    <HoverCard {...args}>
      <HoverCardTrigger
        href="#jane-doe"
        className="text-sm font-medium underline underline-offset-4"
      >
        @janedoe
      </HoverCardTrigger>
      <HoverCardContent side="right" className="w-80">
        <p className="font-medium">Jane Doe</p>
        <p className="mt-1 text-muted-foreground">
          Designs tools for teams that ship together.
        </p>
      </HoverCardContent>
    </HoverCard>
  ),
})
