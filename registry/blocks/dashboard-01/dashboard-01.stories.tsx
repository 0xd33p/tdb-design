import { expect, waitFor } from "storybook/test"

import preview from "../../../.storybook/preview"
import { expectWorkspaceInternalScroll } from "../../../.storybook/workspace-layout"
import { Dashboard01 } from "./dashboard-01"

const meta = preview.meta({
  title: "Block/Application/Dashboard",
  component: Dashboard01,
  parameters: {
    layout: "fullscreen",
  },
})

export const Dashboard01Page = meta.story({
  name: "Dashboard 01",
  render: () => <Dashboard01 />,
  play: async ({ canvas, userEvent }) => {
    expect(
      canvas.getByRole("heading", { name: "Dashboard", level: 1 }),
    ).toBeVisible()
    expect(canvas.getByText("Total Visitors")).toBeVisible()
    expect(canvas.getByRole("navigation", { name: "breadcrumb" })).toBeVisible()
    expect(canvas.getByText("Workspace")).toBeVisible()
    for (const link of ["Dashboard", "Notification", "My Issues", "Issues", "Projects", "Views"]) {
      expect(
        canvas
          .getAllByRole("link", { name: link })
          .some((item) => item.getAttribute("data-slot") === "sidebar-menu-button"),
      ).toBe(true)
    }
    expect(canvas.getByText("Work")).toBeVisible()
    const createIssue = canvas.getByRole("button", { name: "New issue" })
    expect(createIssue.closest("header")).not.toBeNull()
    expect(canvas.getAllByRole("button", { name: "New issue" })).toHaveLength(1)
    expect(canvas.queryByText("Documents")).toBeNull()
    expect(canvas.queryByText("Lifecycle")).toBeNull()
    expect(canvas.getByRole("button", { name: "Luyen Bui account menu" })).toBeVisible()
    if (window.matchMedia("(max-width: 767px)").matches) {
      return
    }
    expect(canvas.getByRole("button", { name: /luyen@example\.com/i })).toBeVisible()
    await expectWorkspaceInternalScroll()
    const sidebar = document.querySelector(
      '[data-slot="sidebar"][data-state]',
    )
    const rail = document.querySelector<HTMLButtonElement>(
      '[data-slot="sidebar-rail"]',
    )
    expect(sidebar).toHaveAttribute("data-state", "expanded")
    expect(rail).not.toBeNull()
    if (!rail) {
      return
    }
    await userEvent.click(rail)
    await waitFor(() =>
      expect(sidebar).toHaveAttribute("data-state", "collapsed"),
    )
    await userEvent.click(rail)
    await waitFor(() =>
      expect(sidebar).toHaveAttribute("data-state", "expanded"),
    )
  },
})

export const CustomPageFrame = meta.story({
  name: "Custom page frame",
  render: () => (
    <Dashboard01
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
    const heading = canvas.getByRole("heading", {
      name: "Dashboard",
      level: 1,
    })
    const content = canvas.getByTestId("custom-page-content")
    expect(frame.contains(heading)).toBe(true)
    expect(frame.contains(content)).toBe(true)
    expect(content.contains(heading)).toBe(false)
    expect(content.textContent).not.toBe("")
  },
})
