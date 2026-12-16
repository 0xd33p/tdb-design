import preview from "../../../.storybook/preview"
import { Bubble, BubbleContent } from "./bubble"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from "./message"

const meta = preview.meta({
  component: Message,
  parameters: { layout: "centered" },
  args: {
    align: "start",
  },
})

export const Default = meta.story({
  render: () => (
    <MessageGroup className="w-96">
      <Message align="start">
        <MessageAvatar className="size-8 text-xs font-medium">AL</MessageAvatar>
        <MessageContent>
          <MessageHeader>Alice Lee · 09:42</MessageHeader>
          <Bubble variant="secondary">
            <BubbleContent>
              Morning! I pushed the new onboarding flow to staging.
            </BubbleContent>
          </Bubble>
          <MessageFooter>Edited</MessageFooter>
        </MessageContent>
      </Message>
      <Message align="end">
        <MessageContent>
          <MessageHeader>You · 09:45</MessageHeader>
          <Bubble align="end">
            <BubbleContent>
              Nice, I will review the empty state before standup.
            </BubbleContent>
          </Bubble>
          <MessageFooter>Delivered</MessageFooter>
        </MessageContent>
      </Message>
      <Message align="start">
        <MessageAvatar className="size-8 text-xs font-medium">AL</MessageAvatar>
        <MessageContent>
          <MessageHeader>Alice Lee · 09:47</MessageHeader>
          <Bubble variant="secondary">
            <BubbleContent>
              Thanks! The checklist is in the shared doc if you want to add
              anything.
            </BubbleContent>
          </Bubble>
          <MessageFooter>Seen</MessageFooter>
        </MessageContent>
      </Message>
    </MessageGroup>
  ),
})

export const GroupedMessages = meta.story({
  render: () => (
    <MessageGroup className="w-96">
      <Message align="start">
        <MessageAvatar className="size-8 text-xs font-medium">MT</MessageAvatar>
        <MessageContent>
          <MessageHeader>Marco Torres · 14:03</MessageHeader>
          <Bubble variant="secondary">
            <BubbleContent>Deploy is green.</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
      <Message align="start">
        <MessageContent>
          <Bubble variant="secondary">
            <BubbleContent>Smoke tests passed on staging.</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
      <Message align="start">
        <MessageContent>
          <Bubble variant="secondary">
            <BubbleContent>Promoting to production now.</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    </MessageGroup>
  ),
})

export const EndAligned = meta.story({
  args: {
    align: "end",
  },
  render: () => (
    <MessageGroup className="w-96">
      <Message align="end">
        <MessageContent>
          <MessageHeader>You · 16:20</MessageHeader>
          <Bubble align="end">
            <BubbleContent>
              I will share the release summary once the build is live.
            </BubbleContent>
          </Bubble>
          <MessageFooter>Delivered</MessageFooter>
        </MessageContent>
      </Message>
    </MessageGroup>
  ),
})

export const AvatarInitials = meta.story({
  render: () => (
    <MessageGroup className="w-96">
      <Message align="start">
        <MessageAvatar className="size-8 text-xs font-medium">PN</MessageAvatar>
        <MessageContent>
          <MessageHeader>Priya Nair · 11:08</MessageHeader>
          <Bubble variant="secondary">
            <BubbleContent>
              Can we move the design review to Thursday afternoon?
            </BubbleContent>
          </Bubble>
          <MessageFooter>2 min ago</MessageFooter>
        </MessageContent>
      </Message>
    </MessageGroup>
  ),
})
