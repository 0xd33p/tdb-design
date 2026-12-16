import preview from "../../../.storybook/preview"
import { expect, fn } from "storybook/test"
import { Bubble, BubbleContent, BubbleGroup, BubbleReactions } from "./bubble"

const onOpenThread = fn()
const onReact = fn()

const meta = preview.meta({
  component: Bubble,
  parameters: { layout: "centered" },
  args: {
    variant: "default",
    align: "start",
  },
})

export const Conversation = meta.story({
  render: () => (
    <BubbleGroup className="w-96">
      <Bubble align="start" variant="secondary">
        <BubbleContent>
          Did the invoice for the March order go out?
        </BubbleContent>
      </Bubble>
      <Bubble align="end">
        <BubbleContent>
          Yes, I sent it this morning. The client has the PDF in their inbox.
        </BubbleContent>
        <BubbleReactions align="end" side="bottom">
          👍 2
        </BubbleReactions>
      </Bubble>
      <Bubble align="start" variant="secondary">
        <BubbleContent>
          Perfect, I will follow up if they have any questions about the payment
          terms.
        </BubbleContent>
      </Bubble>
    </BubbleGroup>
  ),
})

export const Variants = meta.story({
  render: () => (
    <BubbleGroup className="items-start gap-3">
      <Bubble>
        <BubbleContent>Default bubble</BubbleContent>
      </Bubble>
      <Bubble variant="secondary">
        <BubbleContent>Secondary bubble</BubbleContent>
      </Bubble>
      <Bubble variant="muted">
        <BubbleContent>Muted bubble</BubbleContent>
      </Bubble>
      <Bubble variant="tinted">
        <BubbleContent>Tinted bubble</BubbleContent>
      </Bubble>
      <Bubble variant="outline">
        <BubbleContent>Outline bubble</BubbleContent>
      </Bubble>
      <Bubble variant="ghost">
        <BubbleContent>Ghost bubble</BubbleContent>
      </Bubble>
      <Bubble variant="destructive">
        <BubbleContent>Payment method declined</BubbleContent>
      </Bubble>
    </BubbleGroup>
  ),
})

export const Reactions = meta.story({
  render: () => (
    <BubbleGroup className="w-80 gap-12 px-2 py-6">
      <Bubble align="start" variant="secondary">
        <BubbleContent>Ship it! 🚀</BubbleContent>
        <BubbleReactions align="start" side="bottom">
          🎉 2 · ❤️ 1
        </BubbleReactions>
      </Bubble>
      <Bubble align="end">
        <BubbleContent>Great work on the launch.</BubbleContent>
        <BubbleReactions align="end" side="top">
          👍 4
        </BubbleReactions>
      </Bubble>
    </BubbleGroup>
  ),
})

export const Interactive = meta.story({
  render: () => (
    <BubbleGroup className="w-80">
      <Bubble align="start" variant="secondary">
        <BubbleContent
          render={
            <button
              type="button"
              aria-label="Open thread about deployment"
              onClick={onOpenThread}
            />
          }
        >
          Can you review the deployment checklist before Friday?
        </BubbleContent>
        <BubbleReactions align="start" side="bottom">
          <button
            type="button"
            aria-label="React with thumbs up"
            onClick={onReact}
          >
            👍
          </button>
        </BubbleReactions>
      </Bubble>
    </BubbleGroup>
  ),
  play: async ({ canvas, userEvent }) => {
    onOpenThread.mockClear()
    onReact.mockClear()
    await userEvent.click(
      canvas.getByRole("button", { name: "Open thread about deployment" }),
    )
    await expect(onOpenThread).toHaveBeenCalledTimes(1)
    await userEvent.click(
      canvas.getByRole("button", { name: "React with thumbs up" }),
    )
    await expect(onReact).toHaveBeenCalledTimes(1)
  },
})
