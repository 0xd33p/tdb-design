import preview from "../../../.storybook/preview"
import {
  CircleAlertIcon,
  CircleCheckIcon,
  ClockIcon,
  LoaderCircleIcon,
  PencilIcon,
  SearchIcon,
  SparklesIcon,
  TerminalIcon,
} from "lucide-react"
import { expect, fn } from "storybook/test"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "./trace"

const onStepClick = fn()

const meta = preview.meta({
  component: Trace,
  parameters: { layout: "centered" },
})

export const Default = meta.story({
  render: () => (
    <Trace className="w-[28rem]">
      <TraceLine>
        <TraceIcon>
          <SparklesIcon strokeWidth={2} />
        </TraceIcon>
        <TraceTitle>Planning the story cleanup</TraceTitle>
        <TraceDescription>1.2s</TraceDescription>
      </TraceLine>
      <TraceLine>
        <TraceIcon>
          <SearchIcon strokeWidth={2} />
        </TraceIcon>
        <TraceTitle>Searched for Button usage</TraceTitle>
        <TraceDescription>14 matches</TraceDescription>
      </TraceLine>
      <TraceCollapsible>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <PencilIcon strokeWidth={2} />
            </TraceIcon>
            <TraceTitle>Updated story files</TraceTitle>
            <TraceDescription>8 files</TraceDescription>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <div className="flex flex-col gap-1.5 font-mono text-xs">
            <span>src/components/ui/attachment.stories.tsx</span>
            <span>src/components/ui/bubble.stories.tsx</span>
            <span>src/components/ui/direction.stories.tsx</span>
            <span>src/components/ui/marker.stories.tsx</span>
          </div>
        </TraceCollapsibleContent>
      </TraceCollapsible>
      <TraceLine>
        <TraceIcon>
          <TerminalIcon strokeWidth={2} />
        </TraceIcon>
        <TraceTitle>Ran story interaction tests</TraceTitle>
        <TraceDescription>24 passed</TraceDescription>
      </TraceLine>
    </Trace>
  ),
})

export const LineStates = meta.story({
  render: () => (
    <Trace className="w-[28rem]">
      <TraceLine>
        <TraceIcon>
          <CircleCheckIcon strokeWidth={2} />
        </TraceIcon>
        <TraceTitle>Fetched repository metadata</TraceTitle>
        <TraceDescription>0.8s</TraceDescription>
      </TraceLine>
      <TraceLine status="running">
        <TraceIcon>
          <LoaderCircleIcon strokeWidth={2} />
        </TraceIcon>
        <TraceTitle>Reading component sources</TraceTitle>
        <TraceDescription>in progress</TraceDescription>
      </TraceLine>
      <TraceLine status="pending">
        <TraceIcon>
          <ClockIcon strokeWidth={2} />
        </TraceIcon>
        <TraceTitle>Waiting for review</TraceTitle>
      </TraceLine>
      <TraceLine status="error">
        <TraceIcon>
          <CircleAlertIcon strokeWidth={2} />
        </TraceIcon>
        <TraceTitle>Lint failed in src/stories</TraceTitle>
        <TraceDescription>exit 1</TraceDescription>
      </TraceLine>
    </Trace>
  ),
})

export const Expanded = meta.story({
  render: () => (
    <Trace className="w-[28rem]">
      <TraceCollapsible defaultOpen>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <TerminalIcon strokeWidth={2} />
            </TraceIcon>
            <TraceTitle>Ran unit tests</TraceTitle>
            <TraceDescription>84 passed</TraceDescription>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <div className="flex flex-col gap-1 font-mono text-xs">
            <span>src/components/ui/button.test.tsx ✓</span>
            <span>src/components/ui/marker.test.tsx ✓</span>
            <span>84 passed in 2.1s</span>
          </div>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  ),
})

export const Expandable = meta.story({
  render: () => (
    <Trace className="w-[28rem]">
      <TraceCollapsible>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <TerminalIcon strokeWidth={2} />
            </TraceIcon>
            <TraceTitle>Command output</TraceTitle>
            <TraceDescription>3 lines</TraceDescription>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <div className="flex flex-col gap-1 font-mono text-xs">
            <span>$ bun run lint</span>
            <span>Found 0 warnings and 0 errors.</span>
          </div>
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: /Command output/ })
    await expect(trigger).toHaveAttribute("aria-expanded", "false")
    await expect(
      canvas.queryByText("Found 0 warnings and 0 errors."),
    ).not.toBeInTheDocument()
    await userEvent.click(trigger)
    await expect(trigger).toHaveAttribute("aria-expanded", "true")
    await expect(
      canvas.getByText("Found 0 warnings and 0 errors."),
    ).toBeVisible()
  },
})

export const ClickableStep = meta.story({
  render: () => (
    <Trace className="w-[28rem]">
      <button type="button" className="w-fit" onClick={onStepClick}>
        <TraceLine>
          <TraceIcon>
            <PencilIcon strokeWidth={2} />
          </TraceIcon>
          <TraceTitle>Open src/components/ui/button.tsx</TraceTitle>
          <TraceDescription>line 24</TraceDescription>
        </TraceLine>
      </button>
    </Trace>
  ),
  play: async ({ canvas, userEvent }) => {
    onStepClick.mockClear()
    await userEvent.click(
      canvas.getByRole("button", {
        name: /Open src\/components\/ui\/button\.tsx/,
      }),
    )
    await expect(onStepClick).toHaveBeenCalledTimes(1)
  },
})
