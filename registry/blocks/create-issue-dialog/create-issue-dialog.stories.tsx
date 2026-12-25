import { expect, fireEvent, fn, screen, waitFor } from "storybook/test"
import { PlusIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import preview from "../../../.storybook/preview"
import { demoPeople } from "../../../.storybook/demo-people"
import type { IssueOption } from "@/registry/components/issue-metadata/types"
import { CreateIssueDialog } from "./create-issue-dialog"

const departments: IssueOption[] = [
  { value: "design", label: "Design" },
  { value: "engineering", label: "Engineering" },
  { value: "product", label: "Product" },
]

const meta = preview.meta({
  title: "Block/Application/Create Issue Dialog",
  component: CreateIssueDialog,
  args: {
    onSubmit: fn(),
    people: demoPeople,
  },
})

export const CreateLabel = meta.story({
  args: {
    defaultOpen: true,
    onCreateLabel: fn(async (name: string) => ({
      value: "design",
      label: name,
      group: "Workspace labels",
      color: "muted" as const,
    })),
  },
  play: async ({ args, userEvent }) => {
    await userEvent.click(screen.getByRole("button", { name: "Labels" }))
    await userEvent.type(
      await screen.findByRole("textbox", { name: "Add labels" }),
      "Design",
    )
    await userEvent.click(
      await screen.findByRole("button", { name: 'Create "Design"' }),
    )
    await waitFor(() =>
      expect(args.onCreateLabel).toHaveBeenCalledWith("Design"),
    )
    await userEvent.type(
      screen.getByRole("textbox", { name: "Issue title" }),
      "Design tokens audit",
    )
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.queryByRole("textbox", { name: "Add labels" })).toBeNull(),
    )
    await userEvent.click(
      screen.getByRole("button", { name: "Create Issue" }),
    )
    await expect(args.onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({ labels: ["design"] }),
    )
  },
})

export const Default = meta.story({
  args: { defaultOpen: true },
  play: async ({ args, userEvent }) => {
    const submit = screen.getByRole("button", { name: "Create Issue" })
    await expect(submit).toBeDisabled()

    await userEvent.type(
      screen.getByRole("textbox", { name: "Issue title" }),
      "Fix login redirect",
    )
    await userEvent.type(
      screen.getByRole("textbox", { name: "Issue description" }),
      "Redirect back to the original page after sign in.",
    )
    await expect(submit).toBeEnabled()

    await expect(screen.queryByText("Quick suggestions")).toBeNull()
    await userEvent.click(screen.getByRole("button", { name: "Assignee" }))
    await userEvent.click(
      await screen.findByRole("button", { name: "Luyen Bui" }),
    )
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: "Luyen Bui", expanded: false }),
      ).toBeVisible(),
    )

    await userEvent.click(screen.getByRole("button", { name: "Backlog" }))
    const statusSearch = screen.getByRole("textbox", {
      name: "Change status",
    })
    await userEvent.type(statusSearch, "prog")
    await userEvent.click(
      await screen.findByRole("button", { name: "In Progress" }),
    )
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: "In Progress", expanded: false }),
      ).toBeVisible(),
    )

    await userEvent.click(screen.getByRole("button", { name: "Priority" }))
    await userEvent.click(
      await screen.findByRole("button", { name: "Urgent" }),
    )
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: "Urgent", expanded: false }),
      ).toBeVisible(),
    )

    await userEvent.click(screen.getByRole("button", { name: "Project" }))
    await userEvent.click(
      await screen.findByRole("button", { name: "First project" }),
    )
    await waitFor(() =>
      expect(
        screen.getByRole("button", {
          name: "First project",
          expanded: false,
        }),
      ).toBeVisible(),
    )

    await userEvent.click(screen.getByRole("button", { name: "Labels" }))
    await userEvent.click(
      await screen.findByRole("checkbox", { name: "Feature" }),
    )
    await userEvent.click(screen.getByRole("checkbox", { name: "Bug" }))
    await userEvent.click(screen.getByRole("button", { name: "2 labels" }))
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: "2 labels", expanded: false }),
      ).toBeVisible(),
    )

    await userEvent.click(
      screen.getByRole("button", { name: "More options" }),
    )
    await userEvent.click(
      await screen.findByRole("menuitem", { name: /Add link/ }),
    )
    await waitFor(() =>
      expect(
        screen.getByRole("dialog", { name: "Add link to DIN-3" }),
      ).toBeVisible(),
    )
    const addLinkButton = screen.getByRole("button", { name: "Add link" })
    await expect(addLinkButton).toBeDisabled()
    await userEvent.type(
      screen.getByLabelText("URL"),
      "https://linear.app/din/issue/DIN-3",
    )
    await userEvent.type(
      screen.getByLabelText("Title (optional)"),
      "Linear issue",
    )
    await expect(addLinkButton).toBeEnabled()
    await userEvent.click(addLinkButton)
    await waitFor(() =>
      expect(
        screen.queryByRole("dialog", { name: "Add link to DIN-3" }),
      ).toBeNull(),
    )
    await expect(screen.getByText("Linear issue")).toBeVisible()

    await userEvent.click(
      screen.getByRole("button", { name: "More options" }),
    )
    await userEvent.hover(
      await screen.findByRole("menuitem", { name: /Set due date/ }),
    )
    const tomorrowItem = await screen.findByRole("menuitem", {
      name: /Tomorrow/,
    })
    await waitFor(() =>
      expect(getComputedStyle(tomorrowItem).pointerEvents).toBe("auto"),
    )
    fireEvent.click(tomorrowItem)
    await expect(
      await screen.findByRole("button", { name: /Clear due date/ }),
    ).toBeVisible()
    await waitFor(() =>
      expect(screen.queryByRole("menuitem", { name: /Tomorrow/ })).toBeNull(),
    )

    await userEvent.click(
      screen.getByRole("button", { name: "More options" }),
    )
    await userEvent.click(
      await screen.findByRole("menuitem", { name: /Add sub-issue/ }),
    )
    await expect(screen.getByText("Create sub-issue")).toBeVisible()
    await expect(
      screen.queryByRole("button", { name: "Create Issue" }),
    ).toBeNull()
    const addSubIssue = screen.getByRole("button", { name: "Add sub-issue" })
    await expect(addSubIssue).toBeDisabled()
    await userEvent.type(
      await screen.findByRole("textbox", { name: "Sub-issue title" }),
      "Rotate the provider token",
    )
    await userEvent.keyboard("{Enter}")
    await expect(
      screen.getByRole("textbox", { name: "Sub-issue description" }),
    ).toHaveFocus()
    await expect(
      screen.queryByRole("button", { name: /Sub-issues/ }),
    ).toBeNull()
    await userEvent.keyboard("{Control>}{Enter}{/Control}")
    await expect(
      screen.getByRole("button", { name: /Sub-issues/ }),
    ).toBeVisible()
    await expect(screen.getByText("Rotate the provider token")).toBeVisible()
    await expect(
      screen.queryByRole("textbox", { name: "Sub-issue title" }),
    ).toBeNull()

    await userEvent.upload(
      screen.getByLabelText("Attachments"),
      new File(["log"], "trace.log", { type: "text/plain" }),
    )
    await expect(screen.getByText("trace.log")).toBeVisible()

    await userEvent.click(screen.getByRole("switch", { name: "Create more" }))
    await expect(
      screen.getByRole("switch", { name: "Create more" }),
    ).toBeChecked()

    await userEvent.click(
      await screen.findByRole("button", { name: "Create Issue" }),
    )
    await expect(
      screen.getByRole("textbox", { name: "Issue title" }),
    ).toHaveValue("")
    await expect(screen.getByRole("dialog")).toBeVisible()
    const onSubmit = args.onSubmit as unknown as {
      mock: {
        calls: [
          {
            title: string
            description: string
            status: string
            priority: string | null
            assignee: string | null
            project: string | null
            labels: string[]
            dueDate: Date | null
            links: { url: string; title: string }[]
            subIssues: { title: string }[]
            createMore: boolean
          },
        ][]
      }
    }
    const draft = onSubmit.mock.calls[0][0]
    await expect(draft.title).toBe("Fix login redirect")
    await expect(draft.description).toBe(
      "Redirect back to the original page after sign in.",
    )
    await expect(draft.status).toBe("in-progress")
    await expect(draft.priority).toBe("urgent")
    await expect(draft.assignee).toBe("luyen-bui")
    await expect(draft.project).toBe("first-project")
    await expect([...draft.labels].sort()).toEqual(["bug", "feature"])
    await expect(draft.dueDate).toBeInstanceOf(Date)
    await expect(draft.links).toEqual([
      {
        url: "https://linear.app/din/issue/DIN-3",
        title: "Linear issue",
      },
    ])
    await expect(draft.subIssues).toHaveLength(1)
    await expect(draft.subIssues[0].title).toBe("Rotate the provider token")
    await expect(draft.createMore).toBe(true)
  },
})

export const MarkdownDescription = meta.story({
  args: { defaultOpen: true },
  play: async ({ args, userEvent }) => {
    await userEvent.type(
      screen.getByRole("textbox", { name: "Issue title" }),
      "Plan release",
    )
    const description = screen.getByRole("textbox", {
      name: "Issue description",
    })
    await userEvent.click(description)
    await userEvent.keyboard("/")
    await userEvent.click(
      await screen.findByRole("option", { name: /Heading 1/ }),
    )
    await userEvent.keyboard("Scope")
    await expect(
      screen.getByRole("heading", { name: "Scope" }),
    ).toBeVisible()
    await expect(description).not.toHaveTextContent("#")
    await userEvent.keyboard("{Control>}a{/Control}")
    const toolbar = await screen.findByRole("toolbar", {
      name: "Text formatting",
    })
    await expect(toolbar).toBeVisible()
    await userEvent.click(screen.getByRole("button", { name: "Bold" }))
    await waitFor(() =>
      expect(description.innerHTML).toContain("<strong>Scope</strong>"),
    )
    await expect(description).not.toHaveTextContent("**")
    await userEvent.click(
      screen.getByRole("button", { name: "Create Issue" }),
    )
    const onSubmit = args.onSubmit as unknown as {
      mock: { calls: [{ description: string }][] }
    }
    await expect(onSubmit.mock.calls[0][0].description).toBe(
      "# **Scope**",
    )
  },
})

export const AddLink = meta.story({
  args: { defaultOpen: true },
  play: async ({ userEvent }) => {
    await userEvent.click(
      screen.getByRole("button", { name: "More options" }),
    )
    await userEvent.click(
      await screen.findByRole("menuitem", { name: /Add link/ }),
    )
    await waitFor(() =>
      expect(
        screen.getByRole("dialog", { name: "Add link to DIN-3" }),
      ).toBeVisible(),
    )
    await userEvent.type(
      screen.getByLabelText("URL"),
      "https://example.com/spec",
    )
    await userEvent.type(screen.getByLabelText("Title (optional)"), "Spec")
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }))
    await waitFor(() =>
      expect(
        screen.queryByRole("dialog", { name: "Add link to DIN-3" }),
      ).toBeNull(),
    )
    await userEvent.click(
      screen.getByRole("button", { name: "More options" }),
    )
    await userEvent.click(
      await screen.findByRole("menuitem", { name: /Add link/ }),
    )
    await expect(await screen.findByLabelText("URL")).toHaveValue("")
    await expect(screen.getByLabelText("Title (optional)")).toHaveValue("")
    const overlays = document.querySelectorAll('[data-slot="dialog-overlay"]')
    await userEvent.click(overlays[overlays.length - 1] as HTMLElement)
    await waitFor(() =>
      expect(
        screen.queryByRole("dialog", { name: "Add link to DIN-3" }),
      ).toBeNull(),
    )
    await expect(
      screen.getByRole("dialog", { name: "Create issue" }),
    ).toBeVisible()
  },
})

export const Expanded = meta.story({
  args: { defaultOpen: true },
  play: async ({ userEvent }) => {
    await screen.findByRole("dialog")
    await userEvent.click(
      screen.getByRole("button", { name: "Expand editor" }),
    )
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: "Collapse editor" }),
      ).toBeVisible(),
    )
    await userEvent.click(
      screen.getByRole("button", { name: "Collapse editor" }),
    )
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: "Expand editor" }),
      ).toBeVisible(),
    )
  },
})

export const WithTrigger = meta.story({
  args: { defaultOpen: false },
  render: (args) => (
    <CreateIssueDialog
      {...args}
      trigger={
        <Button>
          <PlusIcon />
          New issue
        </Button>
      }
    />
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "New issue" }))
    await waitFor(() => expect(screen.getByRole("dialog")).toBeVisible())
    await userEvent.click(screen.getByRole("button", { name: "Close" }))
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull())
  },
})

export const WithDepartment = meta.story({
  name: "With department",
  args: { defaultOpen: true, departments },
  play: async ({ args, userEvent }) => {
    await userEvent.click(screen.getByRole("button", { name: "Department" }))
    await userEvent.click(
      await screen.findByRole("button", { name: "Design" }),
    )
    await waitFor(() =>
      expect(
        screen.queryByRole("textbox", { name: "Set department" }),
      ).toBeNull(),
    )
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: "Design", expanded: false }),
      ).toBeVisible(),
    )
    await userEvent.click(screen.getByRole("button", { name: "Design" }))
    await userEvent.click(
      await screen.findByRole("button", { name: "No department" }),
    )
    await waitFor(() =>
      expect(
        screen.queryByRole("textbox", { name: "Set department" }),
      ).toBeNull(),
    )
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: "Department", expanded: false }),
      ).toBeVisible(),
    )
    await userEvent.click(screen.getByRole("button", { name: "Department" }))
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
      "Department design audit",
    )
    await userEvent.click(screen.getByRole("switch", { name: "Create more" }))
    await userEvent.click(
      screen.getByRole("button", { name: "Create Issue" }),
    )
    await expect(args.onSubmit).toHaveBeenLastCalledWith(
      expect.objectContaining({
        title: "Department design audit",
        department: "design",
      }),
    )
    await userEvent.click(screen.getByRole("button", { name: "Design" }))
    await userEvent.click(
      await screen.findByRole("button", { name: "No department" }),
    )
    await waitFor(() =>
      expect(
        screen.queryByRole("textbox", { name: "Set department" }),
      ).toBeNull(),
    )
    await userEvent.type(
      screen.getByRole("textbox", { name: "Issue title" }),
      "Unassigned department issue",
    )
    await userEvent.click(
      screen.getByRole("button", { name: "Create Issue" }),
    )
    await expect(args.onSubmit).toHaveBeenLastCalledWith(
      expect.objectContaining({
        title: "Unassigned department issue",
        department: null,
      }),
    )
  },
})
