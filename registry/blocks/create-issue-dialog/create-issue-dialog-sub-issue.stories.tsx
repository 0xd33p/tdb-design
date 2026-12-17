import { expect, fireEvent, fn, screen, waitFor } from "storybook/test"

import preview from "../../../.storybook/preview"
import { demoPeople } from "../../../.storybook/demo-people"
import { CreateIssueDialog } from "./create-issue-dialog"

const meta = preview.meta({
  title: "Block/Application/Create Issue Dialog",
  component: CreateIssueDialog,
  args: {
    onSubmit: fn(),
    people: demoPeople,
  },
})

export const WithSubIssue = meta.story({
  args: {
    defaultOpen: true,
    defaultLabels: ["feature", "bug"],
    defaultAssignee: "luyen-bui",
  },
  play: async ({ userEvent }) => {
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "2 labels" })).toBeVisible(),
    )
    await userEvent.click(
      screen.getByRole("button", { name: "More options" }),
    )
    await userEvent.click(
      await screen.findByRole("menuitem", { name: /Add sub-issue/ }),
    )
    await expect(await screen.findByText("Create sub-issue")).toBeVisible()
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull())
    await expect(
      screen.queryByRole("button", { name: "Create Issue" }),
    ).toBeNull()

    const subIssueOptions = screen.getByRole("button", {
      name: "Sub-issue options",
    })
    await userEvent.click(subIssueOptions)
    await waitFor(() =>
      expect(subIssueOptions).toHaveAttribute("aria-expanded", "true"),
    )
    const subIssueMenu = await screen.findByRole("menu")
    await expect(subIssueMenu).toHaveTextContent("Set due date")
    await expect(subIssueMenu).not.toHaveTextContent("Make recurring")

    await userEvent.hover(
      screen.getByRole("menuitem", { name: /Set due date/ }),
    )
    const tomorrow = await screen.findByRole("menuitem", {
      name: /Tomorrow/,
    })
    await waitFor(() =>
      expect(getComputedStyle(tomorrow).pointerEvents).toBe("auto"),
    )
    fireEvent.click(tomorrow)
    await expect(
      await screen.findByRole("button", { name: /Clear due date/ }),
    ).toBeVisible()
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull())

    await userEvent.click(screen.getByRole("button", { name: "Cancel" }))
    await waitFor(() =>
      expect(screen.queryByText("Create sub-issue")).toBeNull(),
    )
    await expect(
      screen.getByRole("button", { name: "Create Issue" }),
    ).toBeVisible()

    await userEvent.click(
      screen.getByRole("button", { name: "More options" }),
    )
    await userEvent.click(
      await screen.findByRole("menuitem", { name: /Add sub-issue/ }),
    )
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull())
    await userEvent.type(
      await screen.findByRole("textbox", { name: "Sub-issue title" }),
      "First sub-issue",
    )
    await userEvent.click(
      await screen.findByRole("button", { name: "Add sub-issue" }),
    )
    await expect(
      await screen.findByRole("button", { name: /Sub-issues/ }),
    ).toBeVisible()
    await expect(screen.getByText("First sub-issue")).toBeVisible()
    await expect(
      screen.getByRole("button", { name: "Create Issue" }),
    ).toBeVisible()

    await userEvent.click(screen.getByRole("button", { name: "Add" }))
    await expect(await screen.findByText("Create sub-issue")).toBeVisible()
    await expect(
      screen.queryByRole("button", { name: /Sub-issues/ }),
    ).toBeNull()
    await expect(
      screen.queryByRole("button", { name: "Create Issue" }),
    ).toBeNull()
    await userEvent.type(
      screen.getByRole("textbox", { name: "Sub-issue title" }),
      "Second sub-issue",
    )
    await userEvent.click(screen.getByRole("switch", { name: "Create more" }))
    await userEvent.click(
      screen.getByRole("button", { name: "Add sub-issue" }),
    )
    await expect(
      screen.getByRole("textbox", { name: "Sub-issue title" }),
    ).toHaveValue("")
    await expect(
      screen.queryByRole("button", { name: /Sub-issues/ }),
    ).toBeNull()

    await userEvent.click(screen.getByRole("button", { name: "Cancel" }))
    await waitFor(() =>
      expect(screen.queryByText("Create sub-issue")).toBeNull(),
    )
    await expect(
      screen.getByRole("button", { name: "Create Issue" }),
    ).toBeVisible()
    await expect(
      await screen.findByRole("button", { name: "Sub-issues 2" }),
    ).toBeVisible()
    await expect(screen.getByText("Second sub-issue")).toBeVisible()
    await userEvent.click(
      screen.getByRole("button", { name: "Sub-issues 2" }),
    )
    await waitFor(() =>
      expect(screen.queryByText("First sub-issue")).toBeNull(),
    )
    await userEvent.click(
      screen.getByRole("button", { name: "Sub-issues 2" }),
    )
    await expect(await screen.findByText("First sub-issue")).toBeVisible()
    const secondHandle = screen.getByRole("button", {
      name: "Reorder Second sub-issue",
    })
    const firstRow = screen.getAllByRole("listitem")[0]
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
    await waitFor(() =>
      expect(screen.getAllByRole("listitem")[0]).toHaveTextContent(
        "Second sub-issue",
      ),
    )

    await userEvent.click(
      screen.getByRole("button", { name: "More options for Second sub-issue" }),
    )
    await userEvent.click(
      await screen.findByRole("menuitem", { name: "Remove sub-issue" }),
    )
    await waitFor(() =>
      expect(screen.queryByText("Second sub-issue")).toBeNull(),
    )
    await expect(
      screen.getByRole("button", { name: "Sub-issues 1" }),
    ).toBeVisible()
  },
})
