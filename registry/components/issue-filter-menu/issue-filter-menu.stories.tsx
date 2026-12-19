import { expect, fn, screen, waitFor } from "storybook/test"

import preview from "../../../.storybook/preview"
import { demoPeople } from "../../../.storybook/demo-people"
import type { IssueOption } from "@/registry/components/issue-metadata/types"
import { IssueFilterMenu } from "./issue-filter-menu"

const statuses: IssueOption[] = [
  { value: "backlog", label: "Backlog" },
  { value: "todo", label: "Todo" },
  { value: "in-progress", label: "In Progress" },
  { value: "done", label: "Done" },
]

const issues = [
  { status: "backlog", assignee: "luyen-bui" },
  { status: "todo", assignee: "eddie-lake" },
  { status: "in-progress", assignee: "luyen-bui" },
  { status: "done", assignee: "emily-whalen" },
]

const meta = preview.meta({
  title: "Component/Application/Issue Filter Menu",
  component: IssueFilterMenu,
  args: {
    statuses,
    people: demoPeople,
    issues,
    statusFilter: null,
    assigneeFilter: null,
    onStatusFilterChange: fn(),
    onAssigneeFilterChange: fn(),
  },
})

export const FilterByStatus = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Filter issues" })
    expect(trigger).toHaveTextContent("Filter")
    expect(trigger.getBoundingClientRect().width).toBeGreaterThan(40)
    expect(trigger.className).toContain("border-border")
    await userEvent.click(trigger)
    await waitFor(() =>
      expect(
        screen.getByRole("textbox", { name: "Add filter" }),
      ).toBeVisible(),
    )
    await userEvent.click(
      await screen.findByRole("button", { name: "Status" }),
    )
    const todoItem = await screen.findByRole("button", { name: /Todo/ })
    await waitFor(() => expect(todoItem).toBeVisible())
    expect(todoItem).toHaveTextContent("1 issue")
    await userEvent.click(todoItem)
    await expect(args.onStatusFilterChange).toHaveBeenCalledWith("todo")
    await waitFor(() =>
      expect(
        screen.queryByRole("textbox", { name: "Add filter" }),
      ).toBeNull(),
    )
  },
})

export const FilterByAssignee = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Filter issues" }),
    )
    const assigneeItem = await screen.findByRole("button", {
      name: "Assignee",
    })
    await waitFor(() => expect(assigneeItem).toBeVisible())
    await userEvent.click(assigneeItem)
    const person = await screen.findByRole("button", { name: /Luyen Bui/ })
    await waitFor(() => expect(person).toBeVisible())
    expect(person).toHaveTextContent("2 issues")
    await userEvent.click(person)
    await expect(args.onAssigneeFilterChange).toHaveBeenCalledWith("luyen-bui")
  },
})

export const SearchFilters = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Filter issues" }),
    )
    const search = await screen.findByRole("textbox", { name: "Add filter" })
    await waitFor(() => expect(search).toBeVisible())
    await userEvent.type(search, "Ass")
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: "Assignee" }),
      ).toBeVisible(),
    )
    expect(screen.queryByRole("button", { name: "Status" })).toBeNull()
  },
})

export const ClearFilters = meta.story({
  name: "Clear filters",
  args: {
    statusFilter: "todo",
    assigneeFilter: "luyen-bui",
  },
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Filter issues" })
    expect(trigger).toHaveAttribute("data-active", "true")
    await userEvent.click(trigger)
    const clear = await screen.findByRole("button", { name: "Clear filters" })
    await waitFor(() => expect(clear).toBeVisible())
    await userEvent.click(clear)
    await expect(args.onStatusFilterChange).toHaveBeenCalledWith(null)
    await expect(args.onAssigneeFilterChange).toHaveBeenCalledWith(null)
    await waitFor(() =>
      expect(screen.queryByRole("button", { name: "Clear filters" })).toBeNull(),
    )
  },
})

export const MobileIconOnly = meta.story({
  name: "Mobile icon only",
  globals: {
    viewport: { value: "mobile" },
  },
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole("button", { name: "Filter issues" })
    expect(trigger).toHaveTextContent("Filter")
    expect(getComputedStyle(canvas.getByText("Filter")).position).toBe(
      "absolute",
    )
    expect(trigger.getBoundingClientRect().width).toBeLessThanOrEqual(40)
  },
})
