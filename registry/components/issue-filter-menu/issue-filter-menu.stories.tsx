import { expect, fn, screen, waitFor } from "storybook/test"

import preview from "../../../.storybook/preview"
import { demoPeople } from "../../../.storybook/demo-people"
import type {
  IssueOption,
  IssuePerson,
} from "@/registry/components/issue-metadata/types"
import {
  IssueFilterMenu,
  type IssueFilterMenuItem,
} from "./issue-filter-menu"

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

const manyPeople: IssuePerson[] = [
  {
    id: "nguyen-van-an",
    name: "Nguyễn Văn An",
    avatarUrl: "/avatars/person-1.webp",
  },
  {
    id: "nguyen-thi-binh",
    name: "Nguyễn Thị Bình",
    avatarUrl: "/avatars/person-2.webp",
  },
  ...Array.from({ length: 30 }, (_, index) => ({
    id: `person-${index + 1}`,
    name: `Team Member ${index + 1}`,
    avatarUrl: `/avatars/person-${(index % 7) + 1}.webp`,
  })),
]

const manyAgents: IssuePerson[] = Array.from({ length: 12 }, (_, index) => ({
  id: `agent-${index + 1}`,
  name: `Agent ${index + 1}`,
  kind: "bot" as const,
}))

const manyDepartments: IssueOption[] = [
  { value: "design", label: "Design" },
  { value: "engineering", label: "Engineering" },
  { value: "product", label: "Product" },
  { value: "marketing", label: "Marketing" },
  { value: "sales", label: "Sales" },
  { value: "support", label: "Support" },
  { value: "finance", label: "Finance" },
  { value: "people", label: "People" },
  { value: "operations", label: "Operations" },
  { value: "legal", label: "Legal" },
  { value: "research", label: "Research" },
  { value: "nhan-su", label: "Phòng Nhân sự" },
]

const manyIssues: IssueFilterMenuItem[] = [
  { status: "backlog", assignee: "nguyen-van-an", department: "design" },
  { status: "todo", assignee: "nguyen-thi-binh", department: "design" },
  { status: "in-progress", assignee: "person-1", department: "engineering" },
  { status: "done", assignee: "agent-1", department: "engineering" },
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
    onDepartmentFilterChange: fn(),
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

export const SearchLongLists = meta.story({
  name: "Search long lists",
  args: {
    people: [...manyPeople, ...manyAgents],
    departments: manyDepartments,
    issues: manyIssues,
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Filter issues" }),
    )
    await userEvent.click(
      await screen.findByRole("button", { name: "Assignee" }),
    )
    const peopleSearch = await screen.findByRole("textbox", {
      name: "Search people",
    })
    await expect(peopleSearch).toHaveFocus()
    const list = document.querySelector<HTMLElement>(
      '[data-slot="issue-filter-options"]',
    )
    expect(list).not.toBeNull()
    if (list) {
      expect(getComputedStyle(list).overflowY).toBe("auto")
      expect(list.getBoundingClientRect().height).toBeLessThanOrEqual(256)
      expect(list.scrollHeight).toBeGreaterThan(list.clientHeight)
    }
    await userEvent.type(peopleSearch, "nguyen")
    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: /Nguyễn Văn An/ }),
      ).toBeVisible()
      expect(
        screen.getByRole("button", { name: /Nguyễn Thị Bình/ }),
      ).toBeVisible()
    })
    expect(
      screen.queryByRole("button", { name: /Team Member 1/ }),
    ).toBeNull()
    await userEvent.clear(peopleSearch)
    await userEvent.type(peopleSearch, "khong-co-ai")
    await waitFor(() =>
      expect(screen.getByText("No people found.")).toBeVisible(),
    )
    await userEvent.clear(peopleSearch)
    await userEvent.type(peopleSearch, "nguyen")
    await userEvent.keyboard("{ArrowDown}{ArrowDown}{ArrowUp}{Enter}")
    await expect(args.onAssigneeFilterChange).toHaveBeenCalledWith(
      "nguyen-van-an",
    )
    await waitFor(() =>
      expect(
        screen.queryByRole("textbox", { name: "Search people" }),
      ).toBeNull(),
    )

    await userEvent.click(
      canvas.getByRole("button", { name: "Filter issues" }),
    )
    await userEvent.click(await screen.findByRole("button", { name: "Agent" }))
    const agentSearch = await screen.findByRole("textbox", {
      name: "Search agents",
    })
    await expect(agentSearch).toHaveFocus()
    await userEvent.type(agentSearch, "agent 12")
    await waitFor(() =>
      expect(screen.getByRole("button", { name: /Agent 12/ })).toBeVisible(),
    )
    expect(screen.queryByRole("button", { name: /Agent 1\b/ })).toBeNull()
    await userEvent.keyboard("{ArrowDown}{Enter}")
    await expect(args.onAssigneeFilterChange).toHaveBeenCalledWith("agent-12")
    await waitFor(() =>
      expect(
        screen.queryByRole("textbox", { name: "Search agents" }),
      ).toBeNull(),
    )

    await userEvent.click(
      canvas.getByRole("button", { name: "Filter issues" }),
    )
    await userEvent.click(
      await screen.findByRole("button", { name: "Department" }),
    )
    const departmentSearch = await screen.findByRole("textbox", {
      name: "Search departments",
    })
    await expect(departmentSearch).toHaveFocus()
    await userEvent.type(departmentSearch, "nhan")
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: /Phòng Nhân sự/ }),
      ).toBeVisible(),
    )
    expect(screen.queryByRole("button", { name: /^Design/ })).toBeNull()
    await userEvent.keyboard("{ArrowDown}{Enter}")
    await expect(args.onDepartmentFilterChange).toHaveBeenCalledWith("nhan-su")
  },
})

export const DepartmentFilter = meta.story({
  name: "Filter by department",
  args: {
    departments: manyDepartments,
    issues: manyIssues,
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Filter issues" }),
    )
    await userEvent.click(
      await screen.findByRole("button", { name: "Department" }),
    )
    const design = await screen.findByRole("button", { name: /^Design/ })
    await waitFor(() => expect(design).toBeVisible())
    expect(design).toHaveTextContent("2 issues")
    await userEvent.click(design)
    await expect(args.onDepartmentFilterChange).toHaveBeenCalledWith("design")
    await waitFor(() =>
      expect(
        screen.queryByRole("textbox", { name: "Search departments" }),
      ).toBeNull(),
    )
  },
})

export const ToggleDepartment = meta.story({
  name: "Toggle department selection",
  args: {
    departments: manyDepartments,
    issues: manyIssues,
    departmentFilter: "design",
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Filter issues" }),
    )
    await userEvent.click(
      await screen.findByRole("button", { name: "Department" }),
    )
    const design = await screen.findByRole("button", { name: /^Design/ })
    expect(design).toHaveAttribute("aria-pressed", "true")
    await userEvent.click(design)
    await expect(args.onDepartmentFilterChange).toHaveBeenCalledWith(null)
  },
})

export const ClearDepartmentFilters = meta.story({
  name: "Clear filters with department",
  args: {
    departments: manyDepartments,
    issues: manyIssues,
    statusFilter: "todo",
    assigneeFilter: "nguyen-thi-binh",
    departmentFilter: "design",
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
    await expect(args.onDepartmentFilterChange).toHaveBeenCalledWith(null)
  },
})
