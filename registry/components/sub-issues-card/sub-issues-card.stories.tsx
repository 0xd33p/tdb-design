import { useState } from "react"
import { expect, fireEvent, fn, screen, waitFor } from "storybook/test"

import preview from "../../../.storybook/preview"
import type { IssuePerson } from "@/registry/components/issue-metadata/types"
import { SubIssuesCard } from "./sub-issues-card"
import type { SubIssueListItem } from "./types"

type SubIssuesCardDemoProps = {
  initialSubIssues: SubIssueListItem[]
  people: IssuePerson[]
  onAdd: () => void
  onMove: (activeId: number, overId: number) => void
  onRemove: (id: number) => void
}

function SubIssuesCardDemo({
  initialSubIssues,
  people,
  onAdd,
  onMove,
  onRemove,
}: SubIssuesCardDemoProps) {
  const [subIssues, setSubIssues] = useState(initialSubIssues)

  return (
    <SubIssuesCard
      subIssues={subIssues}
      people={people}
      onAdd={onAdd}
      onMove={(activeId, overId) => {
        onMove(activeId, overId)
        setSubIssues((current) => {
          const oldIndex = current.findIndex((item) => item.id === activeId)
          const newIndex = current.findIndex((item) => item.id === overId)
          if (oldIndex < 0 || newIndex < 0 || oldIndex === newIndex) {
            return current
          }
          const next = [...current]
          const [moved] = next.splice(oldIndex, 1)
          next.splice(newIndex, 0, moved)
          return next
        })
      }}
      onRemove={(id) => {
        onRemove(id)
        setSubIssues((current) => current.filter((item) => item.id !== id))
      }}
    />
  )
}

const people: IssuePerson[] = [
  { id: "luyen-bui", name: "Luyen Bui" },
  { id: "linear", name: "Linear", kind: "bot" },
]

const subIssues: SubIssueListItem[] = [
  {
    id: 1,
    title: "First sub-issue",
    status: "backlog",
    assignee: null,
  },
  {
    id: 2,
    title: "Second sub-issue",
    status: "in-progress",
    assignee: "luyen-bui",
  },
]

const meta = preview.meta({
  title: "Component/Application/Sub-issues Card",
  component: SubIssuesCard,
  args: {
    subIssues,
    people,
    onAdd: fn(),
    onMove: fn(),
    onRemove: fn(),
  },
  render: (args) => (
    <SubIssuesCardDemo
      initialSubIssues={args.subIssues}
      people={args.people}
      onAdd={args.onAdd}
      onMove={args.onMove}
      onRemove={args.onRemove}
    />
  ),
})

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await expect(
      canvas.getByRole("button", { name: "Sub-issues 2" }),
    ).toBeVisible()
    await userEvent.click(
      canvas.getByRole("button", { name: "Sub-issues 2" }),
    )
    await waitFor(() =>
      expect(canvas.queryByText("First sub-issue")).toBeNull(),
    )
    await userEvent.click(
      canvas.getByRole("button", { name: "Sub-issues 2" }),
    )
    await expect(
      await canvas.findByText("First sub-issue"),
    ).toBeVisible()
    const secondHandle = canvas.getByRole("button", {
      name: "Reorder Second sub-issue",
    })
    const firstRow = canvas.getAllByRole("listitem")[0]
    const handleRect = secondHandle.getBoundingClientRect()
    const targetRect = firstRow.getBoundingClientRect()
    fireEvent.mouseDown(secondHandle, {
      button: 0,
      clientX: handleRect.left + handleRect.width / 2,
      clientY: handleRect.top + handleRect.height / 2,
    })
    fireEvent.mouseMove(firstRow, {
      clientX: targetRect.left + targetRect.width / 2,
      clientY: targetRect.top + targetRect.height / 2,
    })
    fireEvent.mouseMove(firstRow, {
      clientX: targetRect.left + targetRect.width / 2,
      clientY: targetRect.top + targetRect.height / 2,
    })
    fireEvent.mouseUp(firstRow)
    await expect(args.onMove).toHaveBeenCalledWith(2, 1)
    await waitFor(() =>
      expect(canvas.getAllByRole("listitem")[0]).toHaveTextContent(
        "Second sub-issue",
      ),
    )
  },
})

export const Remove = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", {
        name: "More options for First sub-issue",
      }),
    )
    await userEvent.click(
      await screen.findByRole("menuitem", { name: "Remove sub-issue" }),
    )
    await expect(args.onRemove).toHaveBeenCalledWith(1)
    await waitFor(() =>
      expect(canvas.queryByText("First sub-issue")).toBeNull(),
    )
    await expect(
      canvas.getByRole("button", { name: "Sub-issues 1" }),
    ).toBeVisible()
  },
})
