import { expect, fn, screen, waitFor } from "storybook/test"

import preview from "../../../.storybook/preview"
import {
  expectWorkspaceViewportLocked,
  findWorkspaceScrollViewport,
} from "../../../.storybook/workspace-layout"
import { dragWithMouse } from "../../../.storybook/pointer-drag"
import { expectToolbarControlHeights } from "../../../.storybook/toolbar"
import { Issues01 } from "./issues-01"
import rawData from "./data.json"
import { issues01DataSchema } from "./schema"

const departmentData = issues01DataSchema.parse({
  ...rawData,
  issueList: {
    ...rawData.issueList,
    departments: [
      { value: "design", label: "Design" },
      { value: "engineering", label: "Engineering" },
    ],
    issues: rawData.issueList.issues.map((issue) => ({
      ...issue,
      department: issue.id === "DIN-101" ? "design" : "engineering",
    })),
  },
})

const attachmentData = issues01DataSchema.parse({
  ...rawData,
  issueList: {
    ...rawData.issueList,
    issues: rawData.issueList.issues.map((issue) =>
      issue.id === "DIN-101"
        ? {
            ...issue,
            detail: {
              ...issue.detail,
              events: [
                ...(issue.detail?.events ?? []),
                {
                  id: "event-attachment",
                  type: "attachment",
                  actor: "luyen-bui",
                  attachment: {
                    id: "attachment-1",
                    filename: "evidence-1440.png",
                    size: 184320,
                    src: "/avatars/person-1.webp",
                    contentType: "image/png",
                  },
                  createdAt: "5min ago",
                },
              ],
              comments: [
                {
                  id: "comment-attachment",
                  author: "eddie-lake",
                  body: "Phone evidence is attached.",
                  createdAt: "1d ago",
                  attachments: [
                    {
                      id: "attachment-2",
                      filename: "evidence-390.png",
                      size: 128000,
                      src: "/avatars/person-2.webp",
                      contentType: "image/png",
                    },
                  ],
                },
              ],
            },
          }
        : issue,
    ),
  },
})

const meta = preview.meta({
  title: "Block/Application/Issues",
  component: Issues01,
  parameters: {
    layout: "fullscreen",
  },
})

export const IssueList = meta.story({
  name: "Issue List",
  render: () => <Issues01 />,
  play: async ({ canvas, userEvent }) => {
    expect(
      canvas.getByRole("heading", { name: "Issues", level: 1 }),
    ).toBeVisible()
    const searchControl = window.matchMedia("(max-width: 767px)").matches
      ? canvas.getByRole("button", { name: "Search issues" })
      : canvas.getByRole("textbox", { name: "Search issues" })
    const filterIssues = canvas.getByRole("button", {
      name: "Filter issues",
    })
    const displayOptions = canvas.getByRole("button", {
      name: "Display options",
    })
    expectToolbarControlHeights([
      searchControl.closest('[data-slot="input-group"]'),
      filterIssues,
      displayOptions,
    ])
    if (!window.matchMedia("(max-width: 767px)").matches) {
      expect(filterIssues).toHaveTextContent("Filter")
      expect(displayOptions).toHaveTextContent("List")
      expect(filterIssues.getBoundingClientRect().width).toBeGreaterThan(40)
      expect(displayOptions.getBoundingClientRect().width).toBeGreaterThan(40)
    }
    expect(
      canvas.queryByRole("combobox", { name: "Filter issues by status" }),
    ).toBeNull()
    const createIssue = canvas.getByRole("button", { name: "New issue" })
    expect(createIssue.closest("header")).not.toBeNull()
    expect(canvas.getAllByRole("button", { name: "New issue" })).toHaveLength(1)
    expect(canvas.getByRole("button", { name: "Luyen Bui account menu" })).toBeVisible()
    if (!window.matchMedia("(max-width: 767px)").matches) {
      expect(canvas.getByRole("button", { name: /luyen@example\.com/i })).toBeVisible()
      expectWorkspaceViewportLocked()
      const sidebar = document.querySelector(
        '[data-slot="sidebar"][data-state]',
      )
      const rail = document.querySelector<HTMLButtonElement>(
        '[data-slot="sidebar-rail"]',
      )
      expect(sidebar).toHaveAttribute("data-state", "expanded")
      expect(rail).not.toBeNull()
      if (rail) {
        await userEvent.click(rail)
        await waitFor(() =>
          expect(sidebar).toHaveAttribute("data-state", "collapsed"),
        )
        await userEvent.click(rail)
        await waitFor(() =>
          expect(sidebar).toHaveAttribute("data-state", "expanded"),
        )
      }
    }
    expect(canvas.getByRole("region", { name: "Backlog" })).toHaveTextContent(
      "Plan Q3 roadmap review",
    )
    expect(
      canvas.getByRole("region", { name: "In Progress" }),
    ).toHaveTextContent("Refine issue list drag interactions")

    const source = canvas.getByText("Plan Q3 roadmap review")
    const target = canvas
      .getByText("Refine issue list drag interactions")
      .closest("li")
    expect(target).not.toBeNull()
    if (!target) {
      return
    }
    dragWithMouse(source, target)
    await waitFor(() => {
      expect(
        canvas.getByRole("region", { name: "In Progress" }),
      ).toHaveTextContent("Plan Q3 roadmap review")
    })
    expect(
      canvas.getByRole("region", { name: "Backlog" }),
    ).not.toHaveTextContent("Plan Q3 roadmap review")
  },
})

export const IssueDetail = meta.story({
  name: "Issue Detail",
  render: () => <Issues01 defaultView="detail" defaultIssueId="DIN-101" />,
  play: async ({ canvas }) => {
    if (!window.matchMedia("(max-width: 767px)").matches) {
      expectWorkspaceViewportLocked()
    }
    expect(
      canvas.getByRole("textbox", { name: "Issue title" }),
    ).toHaveValue("Refine issue list drag interactions")
    expect(canvas.getByText("Add description...")).toBeVisible()
    expect(
      canvas.getByRole("button", { name: "Luyen Bui account menu" }),
    ).toBeVisible()
    expect(canvas.getByText("DIN-101")).toBeVisible()
    const backLink = canvas
      .getAllByRole("link", { name: "Issues" })
      .find((link) => link.getAttribute("data-slot") === "breadcrumb-link")
    expect(backLink).toBeVisible()
    expect(canvas.getByRole("button", { name: "In Progress" })).toBeVisible()
    expect(
      canvas.getByRole("button", { name: /Edit labels/ }),
    ).toHaveTextContent("Feature")
    expect(
      canvas.getByRole("button", { name: "First project" }),
    ).toBeVisible()
    expect(canvas.getByRole("button", { name: "Q1" })).toBeVisible()
    expect(canvas.getByRole("button", { name: "Add sub-issues" })).toBeVisible()
    expect(
      canvas.getByRole("region", { name: "Activity" }),
    ).toHaveTextContent("Luyen Bui created · 2d ago")
    expect(canvas.getByRole("region", { name: "Activity" })).toHaveTextContent(
      "Luyen Bui moved from Todo to In Progress · 8min ago",
    )
    expect(canvas.getByRole("button", { name: "Unsubscribe" })).toBeVisible()
  },
})

export const EditIssue = meta.story({
  name: "Edit issue",
  render: () => <Issues01 defaultView="detail" defaultIssueId="DIN-101" />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Add sub-issues" }),
    )
    await waitFor(() => {
      expect(canvas.getByText("Create sub-issue")).toBeVisible()
    })
    await userEvent.type(
      canvas.getByRole("textbox", { name: "Sub-issue title" }),
      "Write regression test",
    )
    await userEvent.type(
      canvas.getByRole("textbox", { name: "Sub-issue description" }),
      "Cover drag keyboard flow",
    )
    await userEvent.click(canvas.getByRole("button", { name: "Add sub-issue" }))
    await waitFor(() => {
      expect(canvas.getByText("Write regression test")).toBeVisible()
    })
    expect(
      canvas.getByRole("button", { name: "Sub-issues 1" }),
    ).toBeVisible()

    await userEvent.type(
      canvas.getByRole("textbox", { name: "Leave a comment" }),
      "Ready for review",
    )
    await userEvent.click(canvas.getByRole("button", { name: "Send comment" }))
    await waitFor(() => {
      expect(canvas.getByText("Ready for review")).toBeVisible()
    })

    await userEvent.click(
      canvas.getByRole("button", { name: "Unsubscribe" }),
    )
    await waitFor(() => {
      expect(
        canvas.getByRole("button", { name: "Subscribe" }),
      ).toBeVisible()
    })

    await userEvent.click(canvas.getByRole("button", { name: "In Progress" }))
    const statusSearch = await screen.findByRole("textbox", {
      name: "Change status",
    })
    await userEvent.type(statusSearch, "done")
    await userEvent.click(await screen.findByRole("button", { name: "Done" }))
    await waitFor(() => {
      expect(canvas.getByRole("button", { name: "Done" })).toBeVisible()
    })

    const title = canvas.getByRole("textbox", { name: "Issue title" })
    await userEvent.clear(title)
    await userEvent.type(title, "Polish drag interactions")
    await expect(title).toHaveValue("Polish drag interactions")

    const backLink = canvas
      .getAllByRole("link", { name: "Issues" })
      .find((link) => link.getAttribute("data-slot") === "breadcrumb-link")
    await userEvent.click(backLink as HTMLElement)
    await waitFor(() => {
      expect(
        canvas.getByRole("heading", { name: "Issues", level: 1 }),
      ).toBeVisible()
    })
    expect(canvas.getByRole("region", { name: "Done" })).toHaveTextContent(
      "Polish drag interactions",
    )
  },
})

export const OpenIssue = meta.story({
  name: "Open issue",
  render: () => <Issues01 />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", {
        name: "Refine issue list drag interactions",
      }),
    )
    await waitFor(() => {
      expect(
        canvas.getByRole("textbox", { name: "Issue title" }),
      ).toHaveValue("Refine issue list drag interactions")
    })
    const backLink = canvas
      .getAllByRole("link", { name: "Issues" })
      .find((link) => link.getAttribute("data-slot") === "breadcrumb-link")
    expect(backLink).toBeVisible()
    await userEvent.click(backLink as HTMLElement)
    await waitFor(() => {
      expect(
        canvas.getByRole("heading", { name: "Issues", level: 1 }),
      ).toBeVisible()
    })
    expect(
      canvas.getByRole("region", { name: "In Progress" }),
    ).toHaveTextContent("Refine issue list drag interactions")
  },
})

export const CreateIssue = meta.story({
  name: "Create issue",
  render: () => <Issues01 />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Add issue to In Progress" }),
    )
    await waitFor(() => {
      expect(
        screen.getByRole("dialog", { name: "Create issue" }),
      ).toBeVisible()
    })
    expect(
      screen.getByRole("button", { name: "In Progress", expanded: false }),
    ).toBeVisible()
    await userEvent.type(
      screen.getByRole("textbox", { name: "Issue title" }),
      "Ship create issue flow",
    )
    await userEvent.click(
      screen.getByRole("button", { name: "Create Issue" }),
    )
    await waitFor(() => {
      expect(
        screen.queryByRole("dialog", { name: "Create issue" }),
      ).toBeNull()
    })
    await waitFor(() => {
      expect(
        canvas.getByRole("region", { name: "In Progress" }),
      ).toHaveTextContent("Ship create issue flow")
    })
    expect(canvas.getByText("DIN-122")).toBeVisible()
    expect(
      canvas.getByRole("button", { name: "Filter issues" }),
    ).toHaveAttribute("data-active", "false")
  },
})

export const CreateLabel = meta.story({
  name: "Create label",
  render: () => (
    <Issues01
      onCreateLabel={async (name: string) => ({
        value: "design",
        label: name,
        group: "Workspace labels",
        color: "muted",
      })}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "New issue" }))
    await userEvent.click(
      await screen.findByRole("button", { name: "Labels" }),
    )
    await userEvent.type(
      await screen.findByRole("textbox", { name: "Add labels" }),
      "Design",
    )
    await userEvent.click(
      await screen.findByRole("button", { name: 'Create "Design"' }),
    )
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: "1 label" }),
      ).toBeVisible(),
    )
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("textbox", { name: "Add labels" })).toBeNull(),
    )
  },
})

export const CreateIssueFromHeader = meta.story({
  name: "Create issue from header",
  render: () => <Issues01 />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "New issue" }),
    )
    await waitFor(() => {
      expect(
        screen.getByRole("dialog", { name: "Create issue" }),
      ).toBeVisible()
    })
    expect(
      screen.getByRole("button", { name: "Backlog", expanded: false }),
    ).toBeVisible()
    await userEvent.type(
      screen.getByRole("textbox", { name: "Issue title" }),
      "Create issue from header",
    )
    await userEvent.click(
      screen.getByRole("button", { name: "Create Issue" }),
    )
    await waitFor(() => {
      expect(
        screen.queryByRole("dialog", { name: "Create issue" }),
      ).toBeNull()
    })
    await waitFor(() => {
      expect(
        canvas.getByRole("region", { name: "Backlog" }),
      ).toHaveTextContent("Create issue from header")
    })
  },
})

export const DeleteSelected = meta.story({
  name: "Delete selected",
  render: () => <Issues01 />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("checkbox", { name: "Select DIN-118" }),
    )
    await userEvent.click(
      canvas.getByRole("checkbox", { name: "Select DIN-121" }),
    )
    expect(await canvas.findByText("2 issues selected")).toBeVisible()
    await userEvent.click(canvas.getByRole("button", { name: "Delete" }))
    await waitFor(() => {
      expect(canvas.queryByText("2 issues selected")).toBeNull()
    })
    expect(
      canvas.getByRole("button", { name: "Filter issues" }),
    ).toBeVisible()
    expect(canvas.queryByText("Audit empty states across settings")).toBeNull()
    expect(canvas.queryByText("Improve keyboard shortcuts help")).toBeNull()
  },
})

export const SearchIssues = meta.story({
  name: "Search issues",
  render: () => <Issues01 />,
  play: async ({ canvas, userEvent }) => {
    const search = canvas.getByRole("textbox", { name: "Search issues" })
    await userEvent.type(search, "roadmap")
    await waitFor(() => {
      expect(canvas.getByRole("region", { name: "Backlog" })).toHaveTextContent(
        "Plan Q3 roadmap review",
      )
      expect(canvas.queryByText("Refine issue list drag interactions")).toBeNull()
    })
    await userEvent.click(canvas.getByRole("button", { name: "Clear search" }))
    await waitFor(() =>
      expect(
        canvas.getByText("Refine issue list drag interactions"),
      ).toBeVisible(),
    )
    await userEvent.type(search, "DIN-118")
    await waitFor(() => {
      expect(canvas.getByRole("region", { name: "Backlog" })).toHaveTextContent(
        "Audit empty states across settings",
      )
      expect(canvas.queryByText("Plan Q3 roadmap review")).toBeNull()
    })
    await userEvent.click(canvas.getByRole("button", { name: "Clear search" }))
    await waitFor(() =>
      expect(canvas.getByText("Plan Q3 roadmap review")).toBeVisible(),
    )
  },
})

export const FilterByStatus = meta.story({
  name: "Filter by status",
  render: () => <Issues01 />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Filter issues" }),
    )
    const statusCategory = await screen.findByRole("button", {
      name: "Status",
    })
    await waitFor(() => expect(statusCategory).toBeVisible())
    await userEvent.click(statusCategory)
    const inProgressOption = await screen.findByRole("button", {
      name: /^In Progress/,
    })
    await waitFor(() => expect(inProgressOption).toBeVisible())
    await userEvent.click(inProgressOption)
    await waitFor(() => {
      expect(canvas.queryByRole("region", { name: "Backlog" })).toBeNull()
      expect(
        canvas.getByRole("region", { name: "In Progress" }),
      ).toBeVisible()
    })
    expect(canvas.queryByText("Plan Q3 roadmap review")).toBeNull()
    expect(
      canvas.getByRole("button", { name: "Filter issues" }),
    ).toHaveAttribute("data-active", "true")
    await userEvent.click(
      canvas.getByRole("button", { name: "Filter issues" }),
    )
    await userEvent.click(await screen.findByRole("button", { name: "Status" }))
    await userEvent.click(
      await screen.findByRole("button", { name: /^In Progress/ }),
    )
    await waitFor(() => {
      expect(canvas.getByRole("region", { name: "Backlog" })).toBeVisible()
    })
    expect(canvas.getByRole("region", { name: "Todo" })).toBeVisible()
    expect(
      canvas.getByRole("button", { name: "Filter issues" }),
    ).toHaveAttribute("data-active", "false")
  },
})

export const FilterCollapsedStatus = meta.story({
  name: "Filter collapsed status",
  render: () => <Issues01 defaultCollapsedStatuses={["done", "canceled"]} />,
  play: async ({ canvas, userEvent }) => {
    expect(
      canvas.getByRole("button", { name: "Expand Done" }),
    ).toHaveAttribute("aria-expanded", "false")
    expect(canvas.getByRole("region", { name: "Done" })).not.toHaveTextContent(
      "Add reusable person avatars",
    )
    await userEvent.click(
      canvas.getByRole("button", { name: "Filter issues" }),
    )
    await userEvent.click(await screen.findByRole("button", { name: "Status" }))
    await userEvent.click(await screen.findByRole("button", { name: /^Done/ }))
    await waitFor(() => {
      expect(canvas.queryByRole("region", { name: "Backlog" })).toBeNull()
      expect(canvas.getByRole("region", { name: "Done" })).toBeVisible()
    })
    expect(
      canvas.getByRole("button", { name: "Collapse Done" }),
    ).toHaveAttribute("aria-expanded", "true")
    expect(canvas.getByRole("region", { name: "Done" })).toHaveTextContent(
      "Add reusable person avatars",
    )
    await userEvent.click(
      canvas.getByRole("button", { name: "Filter issues" }),
    )
    await userEvent.click(await screen.findByRole("button", { name: "Status" }))
    await userEvent.click(await screen.findByRole("button", { name: /^Done/ }))
    await waitFor(() =>
      expect(canvas.getByRole("region", { name: "Backlog" })).toBeVisible(),
    )
    expect(
      canvas.getByRole("button", { name: "Expand Done" }),
    ).toHaveAttribute("aria-expanded", "false")
    expect(
      canvas.getByRole("button", { name: "Expand Canceled" }),
    ).toHaveAttribute("aria-expanded", "false")
  },
})

export const ClearFilters = meta.story({
  name: "Clear all filters",
  render: () => <Issues01 />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Filter issues" }),
    )
    await userEvent.click(await screen.findByRole("button", { name: "Status" }))
    await userEvent.click(
      await screen.findByRole("button", { name: /^In Progress/ }),
    )
    await waitFor(() =>
      expect(canvas.queryByRole("region", { name: "Backlog" })).toBeNull(),
    )
    await userEvent.click(
      canvas.getByRole("button", { name: "Filter issues" }),
    )
    await userEvent.click(await screen.findByRole("button", { name: "Assignee" }))
    await userEvent.click(
      await screen.findByRole("button", { name: /^Jamik Tashpulatov/ }),
    )
    const search = canvas.getByRole("textbox", { name: "Search issues" })
    await userEvent.type(search, "Refine")
    await waitFor(() =>
      expect(canvas.queryByText("Polish sub-issue editor spacing")).toBeNull(),
    )
    await userEvent.click(
      canvas.getByRole("button", { name: "Filter issues" }),
    )
    const clear = await screen.findByRole("button", { name: "Clear filters" })
    await waitFor(() => expect(clear).toBeVisible())
    await userEvent.click(clear)
    await waitFor(() =>
      expect(canvas.getByRole("region", { name: "Backlog" })).toBeVisible(),
    )
    expect(
      canvas.getByRole("textbox", { name: "Search issues" }),
    ).toHaveValue("")
    expect(
      canvas.getByRole("button", { name: "Filter issues" }),
    ).toHaveAttribute("data-active", "false")
    expect(canvas.getByText("Plan Q3 roadmap review")).toBeVisible()
    expect(canvas.getByText("Refine issue list drag interactions")).toBeVisible()
    expect(canvas.getByText("Polish sub-issue editor spacing")).toBeVisible()
  },
})

export const BoardView = meta.story({
  name: "Board view",
  render: () => <Issues01 />,
  play: async ({ canvas, userEvent }) => {
    const displayOptions = canvas.getByRole("button", {
      name: "Display options",
    })
    expect(displayOptions).toHaveTextContent("List")
    await userEvent.click(displayOptions)
    const listOption = await screen.findByRole("menuitemradio", {
      name: "List",
    })
    const boardOption = screen.getByRole("menuitemradio", { name: "Board" })
    expect(listOption).toHaveAttribute("aria-checked", "true")
    expect(boardOption).toHaveAttribute("aria-checked", "false")
    expect(
      screen.queryByRole("menuitemradio", { name: "Timeline" }),
    ).toBeNull()
    await userEvent.click(boardOption)
    await waitFor(() =>
      expect(
        screen.queryByRole("menuitemradio", { name: "Board" }),
      ).toBeNull(),
    )
    expect(
      canvas.getByRole("button", { name: "Display options" }),
    ).toHaveTextContent("Board")
    await waitFor(() =>
      expect(
        document.querySelector('[data-slot="issue-board"]'),
      ).not.toBeNull(),
    )
    expect(getComputedStyle(findWorkspaceScrollViewport()).overflowX).toBe(
      "hidden",
    )
    const board = document.querySelector<HTMLElement>(
      '[data-slot="issue-board"]',
    )
    expect(board).not.toBeNull()
    if (board) {
      expect(getComputedStyle(board).overflowX).toBe("auto")
    }
    expect(canvas.queryByRole("checkbox")).toBeNull()
    expect(
      document.querySelector('[data-slot="selection-bar"]'),
    ).toBeNull()
    expect(canvas.getByRole("region", { name: "Backlog" })).toHaveTextContent(
      "Plan Q3 roadmap review",
    )
    expect(
      canvas.getByRole("region", { name: "In Progress" }),
    ).toHaveTextContent("Refine issue list drag interactions")
    expect(canvas.getByRole("region", { name: "Done" })).toHaveTextContent(
      "Add reusable person avatars",
    )
    await userEvent.click(
      canvas.getByRole("button", { name: "Display options" }),
    )
    expect(
      await screen.findByRole("menuitemradio", { name: "Board" }),
    ).toHaveAttribute("aria-checked", "true")
    await userEvent.click(
      await screen.findByRole("menuitemradio", { name: "List" }),
    )
    await waitFor(() =>
      expect(document.querySelector('[data-slot="issue-board"]')).toBeNull(),
    )
    expect(canvas.getByRole("region", { name: "Backlog" })).toHaveTextContent(
      "Plan Q3 roadmap review",
    )
  },
})

export const BoardOpenIssue = meta.story({
  name: "Open issue from board",
  render: () => <Issues01 />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Display options" }),
    )
    await userEvent.click(
      await screen.findByRole("menuitemradio", { name: "Board" }),
    )
    await waitFor(() =>
      expect(
        document.querySelector('[data-slot="issue-board"]'),
      ).not.toBeNull(),
    )
    await userEvent.click(
      canvas.getByRole("button", { name: "Refine issue list drag interactions" }),
    )
    await waitFor(() => {
      expect(
        canvas.getByRole("textbox", { name: "Issue title" }),
      ).toHaveValue("Refine issue list drag interactions")
    })
    const backLink = canvas
      .getAllByRole("link", { name: "Issues" })
      .find((link) => link.getAttribute("data-slot") === "breadcrumb-link")
    await userEvent.click(backLink as HTMLElement)
    await waitFor(() =>
      expect(
        document.querySelector('[data-slot="issue-board"]'),
      ).not.toBeNull(),
    )
    expect(
      canvas.getByRole("region", { name: "In Progress" }),
    ).toHaveTextContent("Refine issue list drag interactions")
  },
})

export const BoardMoveIssue = meta.story({
  name: "Move issue on board",
  render: () => <Issues01 />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Display options" }),
    )
    await userEvent.click(
      await screen.findByRole("menuitemradio", { name: "Board" }),
    )
    await waitFor(() =>
      expect(
        document.querySelector('[data-slot="issue-board"]'),
      ).not.toBeNull(),
    )
    const source = canvas.getByText("Plan Q3 roadmap review")
    const target = canvas
      .getByText("Refine issue list drag interactions")
      .closest("li")
    expect(target).not.toBeNull()
    if (!target) {
      return
    }
    dragWithMouse(source, target)
    await waitFor(() => {
      expect(
        canvas.getByRole("region", { name: "In Progress" }),
      ).toHaveTextContent("Plan Q3 roadmap review")
      expect(
        canvas.getByRole("region", { name: "Backlog" }),
      ).not.toHaveTextContent("Plan Q3 roadmap review")
    })
  },
})

export const BoardCreateIssue = meta.story({
  name: "Create issue on board",
  render: () => <Issues01 />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Display options" }),
    )
    await userEvent.click(
      await screen.findByRole("menuitemradio", { name: "Board" }),
    )
    await waitFor(() =>
      expect(
        document.querySelector('[data-slot="issue-board"]'),
      ).not.toBeNull(),
    )
    await userEvent.click(
      canvas.getByRole("button", { name: "Add issue to Backlog" }),
    )
    await waitFor(() => {
      expect(
        screen.getByRole("dialog", { name: "Create issue" }),
      ).toBeVisible()
    })
    expect(
      screen.getByRole("button", { name: "Backlog", expanded: false }),
    ).toBeVisible()
    await userEvent.type(
      screen.getByRole("textbox", { name: "Issue title" }),
      "Triage board backlog",
    )
    await userEvent.click(
      screen.getByRole("button", { name: "Create Issue" }),
    )
    await waitFor(() => {
      expect(
        screen.queryByRole("dialog", { name: "Create issue" }),
      ).toBeNull()
    })
    expect(canvas.getByRole("region", { name: "Backlog" })).toHaveTextContent(
      "Triage board backlog",
    )
    expect(document.querySelector('[data-slot="issue-board"]')).not.toBeNull()
  },
})

export const CustomDetailSlots = meta.story({
  name: "Custom detail slots",
  render: () => (
    <Issues01
      defaultView="detail"
      defaultIssueId="DIN-101"
      renderActivity={() => (
        <div data-testid="host-activity">Host activity</div>
      )}
      renderDetailActions={(issue) => (
        <button type="button">Host action {issue.key}</button>
      )}
    />
  ),
  play: async ({ canvas }) => {
    expect(canvas.getByTestId("host-activity")).toBeVisible()
    expect(
      canvas.getByRole("button", { name: "Host action DIN-101" }),
    ).toBeVisible()
    expect(canvas.queryByRole("region", { name: "Activity" })).toBeNull()
  },
})

export const OpenAttachment = meta.story({
  name: "Open attachment",
  args: {
    onOpenAttachment: fn(),
  },
  render: (args) => (
    <Issues01
      data={attachmentData}
      defaultView="detail"
      defaultIssueId="DIN-101"
      onOpenAttachment={args.onOpenAttachment}
    />
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "evidence-1440.png" }),
    )
    await expect(args.onOpenAttachment).toHaveBeenCalledWith("attachment-1")
    await userEvent.click(
      canvas.getByRole("button", { name: "Open evidence-390.png" }),
    )
    await expect(args.onOpenAttachment).toHaveBeenCalledWith("attachment-2")
  },
})

export const CustomPageFrame = meta.story({
  name: "Custom page frame",
  render: () => (
    <Issues01
      renderPage={({ header, content }) => (
        <div
          data-testid="custom-page-frame"
          className="flex min-h-0 min-w-0 flex-1 flex-col"
        >
          {header}
          <div
            data-testid="custom-page-content"
            className="flex min-h-0 min-w-0 flex-1 flex-col"
          >
            {content}
          </div>
        </div>
      )}
    />
  ),
  play: async ({ canvas }) => {
    const frame = canvas.getByTestId("custom-page-frame")
    const heading = canvas.getByRole("heading", { name: "Issues", level: 1 })
    const content = canvas.getByTestId("custom-page-content")
    expect(frame.contains(heading)).toBe(true)
    expect(frame.contains(content)).toBe(true)
    expect(content.contains(heading)).toBe(false)
    expect(content.textContent).not.toBe("")
  },
})

export const CustomSiteHeader = meta.story({
  name: "Custom site header",
  render: () => (
    <Issues01
      homeLabel="Home"
      homeHref="#home"
      renderSiteHeader={(breadcrumb) => (
        <header
          data-testid="host-site-header"
          className="flex h-(--header-height) shrink-0 items-center gap-2 px-4"
        >
          {breadcrumb}
        </header>
      )}
    />
  ),
  play: async ({ canvas }) => {
    const header = canvas.getByTestId("host-site-header")
    expect(header).toBeVisible()
    expect(
      header.contains(
        canvas.getByRole("navigation", { name: "breadcrumb" }),
      ),
    ).toBe(true)
    expect(canvas.getByRole("link", { name: "Home" })).toHaveAttribute(
      "href",
      "#home",
    )
    expect(canvas.queryByRole("link", { name: "Workspace" })).toBeNull()
    expect(
      canvas.queryByRole("button", { name: "Luyen Bui account menu" }),
    ).toBeNull()
  },
})

export const DepartmentFlow = meta.story({
  name: "Department flow",
  render: () => <Issues01 data={departmentData} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Filter issues" }),
    )
    await userEvent.click(
      await screen.findByRole("button", { name: "Department" }),
    )
    const design = await screen.findByRole("button", { name: /^Design/ })
    await waitFor(() => expect(design).toHaveTextContent("1 issue"))
    await userEvent.click(design)
    await waitFor(() => {
      expect(
        canvas.getByRole("region", { name: "Backlog" }),
      ).not.toHaveTextContent("Plan Q3 roadmap review")
      expect(
        canvas.getByRole("region", { name: "In Progress" }),
      ).toHaveTextContent("Refine issue list drag interactions")
    })
    expect(
      canvas.getByRole("button", { name: "Filter issues" }),
    ).toHaveAttribute("data-active", "true")

    await userEvent.click(
      canvas.getByRole("button", { name: "Filter issues" }),
    )
    await userEvent.click(
      await screen.findByRole("button", { name: "Clear filters" }),
    )
    await waitFor(() =>
      expect(canvas.getByRole("region", { name: "Backlog" })).toBeVisible(),
    )

    await userEvent.click(canvas.getByRole("button", { name: "New issue" }))
    await userEvent.click(
      await screen.findByRole("button", { name: "Department" }),
    )
    await userEvent.click(
      await screen.findByRole("button", { name: "Design" }),
    )
    await waitFor(() =>
      expect(
        screen.queryByRole("textbox", { name: "Set department" }),
      ).toBeNull(),
    )
    await userEvent.type(
      screen.getByRole("textbox", { name: "Issue title" }),
      "Department issue",
    )
    await userEvent.click(
      screen.getByRole("button", { name: "Create Issue" }),
    )
    await waitFor(() =>
      expect(
        canvas.getByRole("region", { name: "Backlog" }),
      ).toHaveTextContent("Department issue"),
    )

    await userEvent.click(
      canvas.getByRole("button", {
        name: "Refine issue list drag interactions",
      }),
    )
    await waitFor(() =>
      expect(
        canvas.getByRole("button", { name: "Design" }),
      ).toBeVisible(),
    )
    await userEvent.click(canvas.getByRole("button", { name: "Design" }))
    const search = await screen.findByRole("textbox", {
      name: "Set department",
    })
    await waitFor(() => expect(search).toBeVisible())
    await userEvent.click(
      await screen.findByRole("button", { name: "Engineering" }),
    )
    await waitFor(() =>
      expect(
        canvas.getByRole("button", { name: "Engineering" }),
      ).toBeVisible(),
    )
    await waitFor(() =>
      expect(
        screen.queryByRole("textbox", { name: "Set department" }),
      ).toBeNull(),
    )
  },
})
