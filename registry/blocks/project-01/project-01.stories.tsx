import { expect, screen, waitFor } from "storybook/test"

import preview from "../../../.storybook/preview"
import {
  expectWorkspaceInternalScroll,
  expectWorkspaceViewportLocked,
} from "../../../.storybook/workspace-layout"
import { dragWithMouse } from "../../../.storybook/pointer-drag"
import { expectToolbarControlHeights } from "../../../.storybook/toolbar"
import { Project01 } from "./project-01"

const meta = preview.meta({
  title: "Block/Application/Projects",
  component: Project01,
  parameters: {
    layout: "fullscreen",
  },
})

export const ProjectList = meta.story({
  name: "Project List",
  render: () => <Project01 />,
  play: async ({ canvas, userEvent }) => {
    expect(
      canvas.getByRole("heading", { name: "Projects", level: 1 }),
    ).toBeVisible()
    const searchControl = window.matchMedia("(max-width: 767px)").matches
      ? canvas.getByRole("button", { name: "Search projects" })
      : canvas.getByRole("textbox", { name: "Search projects" })
    const filterProjects = canvas.getByRole("button", {
      name: "Filter projects",
    })
    const displayOptions = canvas.getByRole("button", {
      name: "Display options",
    })
    expectToolbarControlHeights([
      searchControl.closest('[data-slot="input-group"]'),
      filterProjects,
      displayOptions,
    ])
    if (!window.matchMedia("(max-width: 767px)").matches) {
      expect(filterProjects).toHaveTextContent("Filter")
      expect(displayOptions).toHaveTextContent("List")
      expect(filterProjects.getBoundingClientRect().width).toBeGreaterThan(40)
      expect(displayOptions.getBoundingClientRect().width).toBeGreaterThan(40)
    }
    expect(
      canvas.queryByRole("combobox", { name: "Filter projects by status" }),
    ).toBeNull()
    const createProject = canvas.getByRole("button", {
      name: "New project",
    })
    expect(createProject.closest("header")).not.toBeNull()
    expect(
      canvas.getAllByRole("button", { name: "New project" }),
    ).toHaveLength(1)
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
    expect(
      canvas.getByRole("region", { name: "In Progress" }),
    ).toHaveTextContent("Orbit analytics redesign")
    expect(
      canvas.getByRole("region", { name: "In Progress" }),
    ).toHaveTextContent("Billing usage alerts")
    expect(
      canvas.getByRole("region", { name: "Completed" }),
    ).toHaveTextContent("Design system tokens")
    expect(
      canvas.getByRole("button", { name: /Orbit analytics redesign/ }),
    ).toBeVisible()
    expect(
      canvas
        .getByRole("region", { name: "In Progress" })
        .querySelector(".lucide-box"),
    ).not.toBeNull()
  },
})

export const OpenProjectFromList = meta.story({
  name: "Open project from list",
  render: () => <Project01 />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: /Orbit analytics redesign/ }),
    )
    await waitFor(() => {
      expect(
        canvas.getByRole("textbox", { name: "Project name" }),
      ).toHaveValue("Orbit analytics redesign")
    })
    expect(canvas.getByRole("button", { name: "In Progress" })).toBeVisible()
    expect(canvas.getByRole("button", { name: "On track" })).toBeVisible()
    expect(canvas.getByRole("button", { name: "Maya Johnson" })).toBeVisible()
    expect(canvas.getByText("2 of 5 issues")).toBeVisible()
    expect(
      canvas.getByRole("button", { name: "Luyen Bui account menu" }),
    ).toBeVisible()
    expect(canvas.getByRole("navigation", { name: "breadcrumb" })).toHaveTextContent(
      "Orbit analytics redesign",
    )
    expect(canvas.getByRole("region", { name: "Activity" })).toHaveTextContent(
      "Maya Johnson created",
    )
  },
})

export const ProjectDetail = meta.story({
  name: "Project Detail",
  render: () => <Project01 defaultView="detail" defaultProjectId="orbit-analytics" />,
  play: async ({ canvas }) => {
    if (!window.matchMedia("(max-width: 767px)").matches) {
      await expectWorkspaceInternalScroll()
    }
    expect(
      canvas.getByRole("textbox", { name: "Project name" }),
    ).toHaveValue("Orbit analytics redesign")
    expect(
      canvas.getByRole("textbox", { name: "Project description" }),
    ).toBeVisible()
    expect(
      canvas.getByRole("button", { name: "Luyen Bui account menu" }),
    ).toBeVisible()
    expect(canvas.getByRole("navigation", { name: "breadcrumb" })).toHaveTextContent(
      "Orbit analytics redesign",
    )
    expect(canvas.getByRole("button", { name: "In Progress" })).toBeVisible()
    expect(canvas.getByRole("button", { name: "High" })).toBeVisible()
    expect(canvas.getByRole("button", { name: "On track" })).toBeVisible()
    expect(canvas.getByRole("button", { name: "Maya Johnson" })).toBeVisible()
    expect(
      canvas.getByRole("button", { name: "Target date 31 Mar" }),
    ).toBeVisible()
    expect(canvas.getByText("2 of 5 issues")).toBeVisible()
    expect(canvas.getByText("40%")).toBeVisible()
    expect(canvas.getByRole("region", { name: "Milestones" })).toHaveTextContent(
      "Dashboard builder",
    )
    expect(canvas.getByRole("region", { name: "Milestones" })).toHaveTextContent(
      "Shared views",
    )
    expect(canvas.getByRole("region", { name: "Backlog" })).toHaveTextContent(
      "Fix chart resize flicker",
    )
    expect(canvas.getByRole("region", { name: "Done" })).toHaveTextContent(
      "Design saved view toolbar",
    )
    expect(canvas.getByRole("region", { name: "Activity" })).toHaveTextContent(
      "Maya Johnson created · Jan 8",
    )
    expect(canvas.getByRole("region", { name: "Activity" })).toHaveTextContent(
      "Shared views is the current focus for design review.",
    )
    expect(canvas.getByRole("button", { name: "Unsubscribe" })).toBeVisible()
    expect(
      canvas.getByLabelText("Drag to reorder").closest(".markdown-editor-drag-handle"),
    ).not.toBeNull()
    expect(
      document.querySelector('[data-slot="project-detail"] .lucide-box'),
    ).not.toBeNull()
  },
})

export const EditProject = meta.story({
  name: "Edit project",
  render: () => <Project01 defaultView="detail" defaultProjectId="orbit-analytics" />,
  play: async ({ canvas, userEvent }) => {
    const name = canvas.getByRole("textbox", { name: "Project name" })
    await userEvent.clear(name)
    await userEvent.type(name, "Orbit analytics v2")
    await expect(name).toHaveValue("Orbit analytics v2")

    await userEvent.click(canvas.getByRole("button", { name: "In Progress" }))
    const statusSearch = await screen.findByRole("textbox", {
      name: "Change status",
    })
    await userEvent.type(statusSearch, "completed")
    await userEvent.click(
      await screen.findByRole("button", { name: "Completed" }),
    )
    await waitFor(() =>
      expect(canvas.getByRole("button", { name: "Completed" })).toBeVisible(),
    )

    await userEvent.click(canvas.getByRole("button", { name: "On track" }))
    await userEvent.click(
      await screen.findByRole("button", { name: "At risk" }),
    )
    await waitFor(() =>
      expect(canvas.getByRole("button", { name: "At risk" })).toBeVisible(),
    )

    await userEvent.click(canvas.getByRole("button", { name: "Maya Johnson" }))
    await userEvent.click(
      await screen.findByRole("button", { name: "Luyen Bui" }),
    )
    await waitFor(() =>
      expect(canvas.getByRole("button", { name: "Luyen Bui" })).toBeVisible(),
    )

    const source = canvas.getByText("Add share link permissions")
    const target = canvas.getByText("Design saved view toolbar").closest("li")
    expect(target).not.toBeNull()
    if (!target) {
      return
    }
    dragWithMouse(source, target)
    await waitFor(() => {
      expect(
        canvas.getByRole("region", { name: "Done" }),
      ).toHaveTextContent("Add share link permissions")
    })
    expect(canvas.getByText("3 of 5 issues")).toBeVisible()
    expect(canvas.getByText("60%")).toBeVisible()

    await userEvent.click(canvas.getByRole("button", { name: "Unsubscribe" }))
    await waitFor(() =>
      expect(canvas.getByRole("button", { name: "Subscribe" })).toBeVisible(),
    )
  },
})

export const FilterProjects = meta.story({
  name: "Filter projects",
  render: () => <Project01 />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Filter projects" }),
    )
    await userEvent.click(await screen.findByRole("button", { name: "Status" }))
    await userEvent.click(
      await screen.findByRole("button", { name: /^Completed/ }),
    )
    await waitFor(() => {
      expect(
        canvas.queryByRole("region", { name: "In Progress" }),
      ).toBeNull()
      expect(canvas.getByRole("region", { name: "Completed" })).toBeVisible()
    })
    expect(canvas.queryByText("Orbit analytics redesign")).toBeNull()
    expect(canvas.getByText("Design system tokens")).toBeVisible()
    await userEvent.click(
      canvas.getByRole("button", { name: "Filter projects" }),
    )
    await userEvent.click(await screen.findByRole("button", { name: "Status" }))
    await userEvent.click(
      await screen.findByRole("button", { name: /^Completed/ }),
    )
    await waitFor(() =>
      expect(canvas.getByRole("region", { name: "In Progress" })).toBeVisible(),
    )
  },
})

export const ClearFilters = meta.story({
  name: "Clear all filters",
  render: () => <Project01 />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Filter projects" }),
    )
    await userEvent.click(await screen.findByRole("button", { name: "Status" }))
    await userEvent.click(
      await screen.findByRole("button", { name: /^In Progress/ }),
    )
    await waitFor(() =>
      expect(canvas.queryByRole("region", { name: "Completed" })).toBeNull(),
    )
    await userEvent.click(
      canvas.getByRole("button", { name: "Filter projects" }),
    )
    await userEvent.click(await screen.findByRole("button", { name: "Lead" }))
    await userEvent.click(
      await screen.findByRole("button", { name: /^Maya Johnson/ }),
    )
    await userEvent.click(
      canvas.getByRole("button", { name: "Filter projects" }),
    )
    await userEvent.click(await screen.findByRole("button", { name: "Health" }))
    await userEvent.click(
      await screen.findByRole("button", { name: /^On track/ }),
    )
    const search = canvas.getByRole("textbox", { name: "Search projects" })
    await userEvent.type(search, "saved")
    await waitFor(() =>
      expect(canvas.queryByText("Billing usage alerts")).toBeNull(),
    )
    await userEvent.click(
      canvas.getByRole("button", { name: "Filter projects" }),
    )
    const clear = await screen.findByRole("button", { name: "Clear filters" })
    await waitFor(() => expect(clear).toBeVisible())
    await userEvent.click(clear)
    await waitFor(() =>
      expect(canvas.getByRole("region", { name: "Backlog" })).toBeVisible(),
    )
    expect(
      canvas.getByRole("textbox", { name: "Search projects" }),
    ).toHaveValue("")
    expect(
      canvas.getByRole("button", { name: "Filter projects" }),
    ).toHaveAttribute("data-active", "false")
    expect(canvas.getByText("Orbit analytics redesign")).toBeVisible()
    expect(canvas.getByText("Billing usage alerts")).toBeVisible()
  },
})

export const CustomPageFrame = meta.story({
  name: "Custom page frame",
  render: () => (
    <Project01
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
    const heading = canvas.getByRole("heading", { name: "Projects", level: 1 })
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
    <Project01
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
