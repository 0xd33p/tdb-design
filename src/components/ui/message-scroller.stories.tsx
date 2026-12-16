import preview from "../../../.storybook/preview"
import { expect, waitFor } from "storybook/test"
import { Bubble, BubbleContent } from "./bubble"
import { Message, MessageContent, MessageHeader } from "./message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "./message-scroller"

const messages = [
  {
    id: "m1",
    author: "Maya Chen",
    time: "09:12",
    align: "start",
    text: "Morning everyone — the staging build is ready for QA.",
  },
  {
    id: "m2",
    author: "You",
    time: "09:14",
    align: "end",
    text: "Great, I will start with the onboarding flow.",
  },
  {
    id: "m3",
    author: "Maya Chen",
    time: "09:15",
    align: "start",
    text: "Please check the empty state on mobile too. That is where the old layout broke.",
  },
  {
    id: "m4",
    author: "Jon Bell",
    time: "09:18",
    align: "start",
    text: "I can take the billing settings page after lunch.",
  },
  {
    id: "m5",
    author: "You",
    time: "09:20",
    align: "end",
    text: "Onboarding looks good so far. One spacing issue on the plan step.",
  },
  {
    id: "m6",
    author: "Maya Chen",
    time: "09:22",
    align: "start",
    text: "Got it, I will tighten the spacing between the cards and the action row.",
  },
  {
    id: "m7",
    author: "Jon Bell",
    time: "09:31",
    align: "start",
    text: "Billing settings are done. The invoice table now wraps cleanly on small screens.",
  },
  {
    id: "m8",
    author: "You",
    time: "09:34",
    align: "end",
    text: "Nice. Did the download button keep its focus ring after the refactor?",
  },
  {
    id: "m9",
    author: "Jon Bell",
    time: "09:36",
    align: "start",
    text: "Yes, and the keyboard shortcut still opens the export dialog.",
  },
  {
    id: "m10",
    author: "Maya Chen",
    time: "09:40",
    align: "start",
    text: "Mobile empty state is fixed. I added a short description and a primary action.",
  },
  {
    id: "m11",
    author: "You",
    time: "09:42",
    align: "end",
    text: "Perfect. Let us run the interaction tests before we merge.",
  },
  {
    id: "m12",
    author: "Maya Chen",
    time: "09:45",
    align: "start",
    text: "All green. Ready for final review whenever you are.",
  },
] as const

function ChatLog({
  defaultScrollPosition = "end",
  direction = "end",
}: {
  defaultScrollPosition?: "start" | "end" | "last-anchor"
  direction?: "start" | "end"
}) {
  return (
    <div className="h-[30rem] w-96 overflow-hidden rounded-2xl border bg-card">
      <MessageScrollerProvider defaultScrollPosition={defaultScrollPosition}>
        <MessageScroller>
          <MessageScrollerViewport aria-label="Product team chat">
            <MessageScrollerContent className="gap-4 p-4">
              {messages.map((message, index) => (
                <MessageScrollerItem
                  key={message.id}
                  messageId={message.id}
                  scrollAnchor={index === messages.length - 1}
                >
                  <Message align={message.align}>
                    <MessageContent>
                      <MessageHeader>
                        {message.author} · {message.time}
                      </MessageHeader>
                      <Bubble
                        align={message.align}
                        variant={
                          message.align === "end" ? "default" : "secondary"
                        }
                      >
                        <BubbleContent>{message.text}</BubbleContent>
                      </Bubble>
                    </MessageContent>
                  </Message>
                </MessageScrollerItem>
              ))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton direction={direction} behavior="auto" />
        </MessageScroller>
      </MessageScrollerProvider>
    </div>
  )
}

const meta = preview.meta({
  component: MessageScroller,
  parameters: { layout: "centered" },
})

export const Default = meta.story({
  render: () => <ChatLog />,
})

export const JumpToEnd = meta.story({
  render: () => <ChatLog defaultScrollPosition="start" />,
  play: async ({ canvas, userEvent }) => {
    const viewport = canvas.getByRole("region", { name: "Product team chat" })
    const button = canvas.getByRole("button", { name: "Scroll to end" })
    await waitFor(() => expect(button).toHaveAttribute("data-active", "true"))
    await userEvent.click(button)
    await waitFor(() => {
      expect(viewport.scrollTop).toBeGreaterThanOrEqual(
        viewport.scrollHeight - viewport.clientHeight - 4,
      )
      expect(button).toHaveAttribute("data-active", "false")
    })
  },
})

export const JumpToStart = meta.story({
  render: () => <ChatLog direction="start" />,
  play: async ({ canvas, userEvent }) => {
    const viewport = canvas.getByRole("region", { name: "Product team chat" })
    const button = canvas.getByRole("button", { name: "Scroll to start" })
    await waitFor(() => expect(button).toHaveAttribute("data-active", "true"))
    await userEvent.click(button)
    await waitFor(() => {
      expect(viewport.scrollTop).toBeLessThan(4)
      expect(button).toHaveAttribute("data-active", "false")
    })
  },
})

export const Empty = meta.story({
  render: () => (
    <div className="h-64 w-96 overflow-hidden rounded-2xl border bg-card">
      <MessageScrollerProvider>
        <MessageScroller>
          <MessageScrollerViewport aria-label="Empty conversation">
            <MessageScrollerContent className="items-center justify-center p-6 text-center text-sm text-muted-foreground">
              No messages yet. Start the conversation from the composer below.
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton behavior="auto" />
        </MessageScroller>
      </MessageScrollerProvider>
    </div>
  ),
})
