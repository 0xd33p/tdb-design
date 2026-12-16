import preview from "../../../.storybook/preview"
import { ScrollArea } from "./scroll-area"

const meta = preview.meta({
  component: ScrollArea,
  parameters: { layout: "centered" },
})

const updates = [
  {
    title: "Faster sync engine",
    description:
      "Local edits now upload in parallel and recover from dropped connections.",
  },
  {
    title: "Offline drafts",
    description: "Draft documents stay editable without a network connection.",
  },
  {
    title: "Refreshed settings layout",
    description:
      "Workspace preferences are grouped by team, billing, and security.",
  },
  {
    title: "Keyboard command menu",
    description:
      "Press Cmd+K to jump between projects, issues, and saved views.",
  },
  {
    title: "Improved audit log",
    description: "Filter events by actor, project, and date range.",
  },
  {
    title: "Custom notification hours",
    description: "Choose quiet hours for mentions and assignment alerts.",
  },
  {
    title: "Bulk archive workflow",
    description: "Archive completed projects with a single confirmation step.",
  },
  {
    title: "New CSV importer",
    description: "Map columns before importing tasks from spreadsheets.",
  },
]

const pipeline = [
  {
    stage: "Backlog",
    items: [
      "Polish empty states",
      "Document keyboard shortcuts",
      "Add export filters",
    ],
  },
  {
    stage: "In progress",
    items: [
      "Refine onboarding checklist",
      "Build usage report",
      "Review billing copy",
    ],
  },
  {
    stage: "Review",
    items: ["Audit notification settings", "Check mobile navigation"],
  },
  {
    stage: "Ready",
    items: ["Publish release notes", "Update help center screenshots"],
  },
  {
    stage: "Shipped",
    items: [
      "Team invitations",
      "Dark theme contrast pass",
      "Faster search index",
    ],
  },
]

export const Default = meta.story({
  render: () => (
    <ScrollArea className="h-72 w-80 rounded-3xl border">
      <div className="flex flex-col gap-4 p-4 text-sm">
        {updates.map((update) => (
          <div key={update.title} className="space-y-1">
            <p className="font-medium">{update.title}</p>
            <p className="text-muted-foreground">{update.description}</p>
          </div>
        ))}
      </div>
    </ScrollArea>
  ),
})

export const Horizontal = meta.story({
  render: () => (
    <ScrollArea className="h-44 w-80 rounded-3xl border">
      <div className="grid w-[44rem] grid-cols-5 gap-3 p-4 text-sm">
        {pipeline.map((column) => (
          <div key={column.stage} className="rounded-2xl border p-3">
            <p className="mb-2 font-medium">{column.stage}</p>
            <div className="flex flex-col gap-2">
              {column.items.map((item) => (
                <p
                  key={item}
                  className="rounded-xl bg-muted px-2 py-1.5 text-xs"
                >
                  {item}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </ScrollArea>
  ),
})

export const BothAxes = meta.story({
  name: "Both axes",
  render: () => (
    <ScrollArea className="h-64 w-80 rounded-3xl border">
      <div className="w-[36rem] p-4 text-sm">
        <p className="mb-3 font-medium">Release checklist</p>
        <div className="grid grid-cols-3 gap-3">
          {updates.map((update) => (
            <div key={update.title} className="rounded-2xl border p-3">
              <p className="font-medium">{update.title}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {update.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </ScrollArea>
  ),
})
