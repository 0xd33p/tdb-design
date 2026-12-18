import { expect, screen, waitFor } from "storybook/test"

import preview from "../../../.storybook/preview"
import { dragWithMouse } from "../../../.storybook/pointer-drag"
import { Project01 } from "./project-01"

const meta = preview.meta({
  title: "Block/Application/Projects",
  component: Project01,
  parameters: {
    layout: "fullscreen",
  },
})

export const CollapseProjectGroup = meta.story({
  name: "Collapse project group",
  render: () => <Project01 />,
  play: async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole("button", { name: "Collapse In Progress" })
    expect(toggle).toHaveAttribute("aria-expanded", "true")
    expect(canvas.getByRole("region", { name: "In Progress" })).toHaveTextContent(
      "Orbit analytics redesign",
    )
    expect(canvas.getByRole("region", { name: "Paused" })).toHaveTextContent(
      "No projects",
    )
    await userEvent.click(toggle)
    expect(toggle).toHaveAttribute("aria-expanded", "false")
    expect(toggle).toHaveAccessibleName("Expand In Progress")
    expect(
      canvas.getByRole("region", { name: "In Progress" }),
    ).not.toHaveTextContent("Orbit analytics redesign")
    expect(canvas.getByRole("region", { name: "Completed" })).toHaveTextContent(
      "Design system tokens",
    )
    await userEvent.click(toggle)
    expect(toggle).toHaveAttribute("aria-expanded", "true")
    expect(canvas.getByRole("region", { name: "In Progress" })).toHaveTextContent(
      "Orbit analytics redesign",
    )
  },
})

export const AddProject = meta.story({
  name: "Add project to status",
  render: () => <Project01 />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Add project to Planned" }),
    )
    await waitFor(() =>
      expect(
        screen.getByRole("dialog", { name: "New project" }),
      ).toBeVisible(),
    )
    expect(screen.getByRole("button", { name: "Planned" })).toBeVisible()
    await userEvent.type(
      screen.getByRole("textbox", { name: "Project name" }),
      "Search relevance",
    )
    await userEvent.click(
      screen.getByRole("button", { name: "Create project" }),
    )
    await waitFor(() =>
      expect(screen.queryByRole("dialog", { name: "New project" })).toBeNull(),
    )
    await waitFor(() =>
      expect(
        canvas.getByRole("textbox", { name: "Project name" }),
      ).toHaveValue("Search relevance"),
    )
    const backLink = canvas
      .getAllByRole("link", { name: "Projects" })
      .find((link) => link.getAttribute("data-slot") === "breadcrumb-link")
    await userEvent.click(backLink as HTMLElement)
    await waitFor(() =>
      expect(canvas.getByRole("region", { name: "Planned" })).toHaveTextContent(
        "Search relevance",
      ),
    )
  },
})

export const DeleteSelectedProjects = meta.story({
  name: "Delete selected projects",
  render: () => <Project01 />,
  play: async ({ canvas, userEvent }) => {
    const first = canvas.getByRole("checkbox", {
      name: "Select Orbit analytics redesign",
    })
    const second = canvas.getByRole("checkbox", {
      name: "Select Billing usage alerts",
    })
    await userEvent.click(first)
    await userEvent.click(second)
    expect(await canvas.findByText("2 projects selected")).toBeVisible()
    await userEvent.click(
      canvas.getByRole("button", { name: "Clear selection" }),
    )
    await waitFor(() =>
      expect(canvas.queryByText("2 projects selected")).toBeNull(),
    )
    expect(first).not.toBeChecked()
    expect(second).not.toBeChecked()
    await userEvent.click(first)
    await userEvent.click(second)
    expect(await canvas.findByText("2 projects selected")).toBeVisible()
    await userEvent.click(canvas.getByRole("button", { name: "Delete" }))
    await waitFor(() =>
      expect(canvas.queryByText("2 projects selected")).toBeNull(),
    )
    expect(canvas.queryByText("Orbit analytics redesign")).toBeNull()
    expect(canvas.queryByText("Billing usage alerts")).toBeNull()
    expect(canvas.getByRole("region", { name: "In Progress" })).toHaveTextContent(
      "No projects",
    )
  },
})

export const MoveProject = meta.story({
  name: "Move project to status",
  render: () => <Project01 />,
  play: async ({ canvas }) => {
    const source = canvas.getByText("Orbit analytics redesign")
    const target = canvas.getByText("Design system tokens").closest("li")
    expect(target).not.toBeNull()
    if (!target) {
      return
    }
    dragWithMouse(source, target)
    await waitFor(() => {
      expect(canvas.getByRole("region", { name: "Completed" })).toHaveTextContent(
        "Orbit analytics redesign",
      )
      expect(
        canvas.getByRole("region", { name: "In Progress" }),
      ).not.toHaveTextContent("Orbit analytics redesign")
    })
  },
})

export const ReorderProjects = meta.story({
  name: "Reorder projects in status",
  render: () => <Project01 />,
  play: async ({ canvas }) => {
    const source = canvas.getByText("Orbit analytics redesign")
    const target = canvas.getByText("Billing usage alerts").closest("li")
    expect(target).not.toBeNull()
    if (!target) {
      return
    }
    dragWithMouse(source, target)
    await waitFor(() => {
      const rows = [
        ...canvas
          .getByRole("region", { name: "In Progress" })
          .querySelectorAll('[data-slot="project-row"]'),
      ]
      expect(rows[0]).toHaveTextContent("Billing usage alerts")
      expect(rows[1]).toHaveTextContent("Orbit analytics redesign")
    })
  },
})

export const SearchProjects = meta.story({
  name: "Search projects",
  render: () => <Project01 />,
  play: async ({ canvas, userEvent }) => {
    const search = canvas.getByRole("textbox", { name: "Search projects" })
    await userEvent.type(search, "offline")
    await waitFor(() => {
      expect(canvas.getByRole("region", { name: "Planned" })).toHaveTextContent(
        "Mobile offline mode",
      )
      expect(canvas.queryByText("Orbit analytics redesign")).toBeNull()
    })
    await userEvent.click(canvas.getByRole("button", { name: "Clear search" }))
    await waitFor(() =>
      expect(canvas.getByText("Orbit analytics redesign")).toBeVisible(),
    )
    await userEvent.type(search, "saved views")
    await waitFor(() => {
      expect(
        canvas.getByRole("region", { name: "In Progress" }),
      ).toHaveTextContent("Orbit analytics redesign")
      expect(canvas.queryByText("Billing usage alerts")).toBeNull()
    })
    await userEvent.click(canvas.getByRole("button", { name: "Clear search" }))
    await waitFor(() =>
      expect(canvas.getByText("Billing usage alerts")).toBeVisible(),
    )
  },
})

export const FilterProjectMenu = meta.story({
  name: "Filter projects menu",
  render: () => <Project01 />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Filter projects" }),
    )
    const statusCategory = await screen.findByRole("button", {
      name: "Status",
    })
    await waitFor(() => expect(statusCategory).toBeVisible())
    expect(screen.getByRole("button", { name: "Lead" })).toBeVisible()
    expect(screen.getByRole("button", { name: "Health" })).toBeVisible()

    await userEvent.click(statusCategory)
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
    const statusCategoryAgain = await screen.findByRole("button", {
      name: "Status",
    })
    await waitFor(() => expect(statusCategoryAgain).toBeVisible())
    await userEvent.click(statusCategoryAgain)
    await userEvent.click(
      await screen.findByRole("button", { name: /^Completed/ }),
    )
    await waitFor(() =>
      expect(canvas.getByRole("region", { name: "In Progress" })).toBeVisible(),
    )

    await userEvent.click(
      canvas.getByRole("button", { name: "Filter projects" }),
    )
    const leadCategory = await screen.findByRole("button", { name: "Lead" })
    await waitFor(() => expect(leadCategory).toBeVisible())
    await userEvent.click(leadCategory)
    await userEvent.click(
      await screen.findByRole("button", { name: /^Maya Johnson/ }),
    )
    await waitFor(() => {
      expect(
        canvas.getByRole("region", { name: "In Progress" }),
      ).toHaveTextContent("Orbit analytics redesign")
      expect(canvas.queryByText("Billing usage alerts")).toBeNull()
    })

    await userEvent.click(
      canvas.getByRole("button", { name: "Filter projects" }),
    )
    const leadCategoryAgain = await screen.findByRole("button", {
      name: "Lead",
    })
    await waitFor(() => expect(leadCategoryAgain).toBeVisible())
    await userEvent.click(leadCategoryAgain)
    await userEvent.click(
      await screen.findByRole("button", { name: /^Maya Johnson/ }),
    )
    await waitFor(() =>
      expect(canvas.getByText("Billing usage alerts")).toBeVisible(),
    )

    await userEvent.click(
      canvas.getByRole("button", { name: "Filter projects" }),
    )
    const healthCategory = await screen.findByRole("button", {
      name: "Health",
    })
    await waitFor(() => expect(healthCategory).toBeVisible())
    await userEvent.click(healthCategory)
    await userEvent.click(
      await screen.findByRole("button", { name: /^At risk/ }),
    )
    await waitFor(() => {
      expect(canvas.getByText("Billing usage alerts")).toBeVisible()
      expect(canvas.getByText("Mobile offline mode")).toBeVisible()
      expect(canvas.queryByText("Orbit analytics redesign")).toBeNull()
      expect(canvas.queryByText("Design system tokens")).toBeNull()
    })
  },
})

export const BoardView = meta.story({
  name: "Board view",
  render: () => <Project01 />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Display options" }),
    )
    const listOption = await screen.findByRole("menuitemradio", {
      name: "List",
    })
    const boardOption = screen.getByRole("menuitemradio", { name: "Board" })
    expect(listOption).toHaveAttribute("aria-checked", "true")
    expect(boardOption).toHaveAttribute("aria-checked", "false")
    await userEvent.click(boardOption)
    await waitFor(() =>
      expect(
        document.querySelector('[data-slot="project-board"]'),
      ).not.toBeNull(),
    )
    expect(
      canvas.getByRole("region", { name: "In Progress" }),
    ).toHaveTextContent("Orbit analytics redesign")
    expect(
      canvas.getByRole("region", { name: "In Progress" }),
    ).toHaveTextContent("Rebuild the analytics workspace")
    expect(canvas.getByRole("region", { name: "Planned" })).toHaveTextContent(
      "Mobile offline mode",
    )
    expect(canvas.getByRole("region", { name: "Completed" })).toHaveTextContent(
      "Design system tokens",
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
      expect(document.querySelector('[data-slot="project-board"]')).toBeNull(),
    )
    expect(
      canvas.getByRole("region", { name: "In Progress" }),
    ).toHaveTextContent("Orbit analytics redesign")
  },
})

export const BoardOpenProject = meta.story({
  name: "Open project from board",
  render: () => <Project01 />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Display options" }),
    )
    await userEvent.click(
      await screen.findByRole("menuitemradio", { name: "Board" }),
    )
    await waitFor(() =>
      expect(
        document.querySelector('[data-slot="project-board"]'),
      ).not.toBeNull(),
    )
    await userEvent.click(
      canvas.getByRole("button", { name: "Orbit analytics redesign" }),
    )
    await waitFor(() =>
      expect(
        canvas.getByRole("textbox", { name: "Project name" }),
      ).toHaveValue("Orbit analytics redesign"),
    )
    const backLink = canvas
      .getAllByRole("link", { name: "Projects" })
      .find((link) => link.getAttribute("data-slot") === "breadcrumb-link")
    await userEvent.click(backLink as HTMLElement)
    await waitFor(() =>
      expect(
        document.querySelector('[data-slot="project-board"]'),
      ).not.toBeNull(),
    )
    expect(
      canvas.getByRole("region", { name: "In Progress" }),
    ).toHaveTextContent("Orbit analytics redesign")
  },
})

export const BoardMoveProject = meta.story({
  name: "Move project on board",
  render: () => <Project01 />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Display options" }),
    )
    await userEvent.click(
      await screen.findByRole("menuitemradio", { name: "Board" }),
    )
    await waitFor(() =>
      expect(
        document.querySelector('[data-slot="project-board"]'),
      ).not.toBeNull(),
    )
    const source = canvas.getByText("Orbit analytics redesign")
    const target = canvas.getByText("Design system tokens").closest("li")
    expect(target).not.toBeNull()
    if (!target) {
      return
    }
    dragWithMouse(source, target)
    await waitFor(() => {
      expect(
        canvas.getByRole("region", { name: "Completed" }),
      ).toHaveTextContent("Orbit analytics redesign")
      expect(
        canvas.getByRole("region", { name: "In Progress" }),
      ).not.toHaveTextContent("Orbit analytics redesign")
    })
  },
})

export const BoardDeleteSelected = meta.story({
  name: "Delete selected projects on board",
  render: () => <Project01 />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Display options" }),
    )
    await userEvent.click(
      await screen.findByRole("menuitemradio", { name: "Board" }),
    )
    await waitFor(() =>
      expect(
        document.querySelector('[data-slot="project-board"]'),
      ).not.toBeNull(),
    )
    await userEvent.click(
      canvas.getByRole("checkbox", { name: "Select Orbit analytics redesign" }),
    )
    await userEvent.click(
      canvas.getByRole("checkbox", { name: "Select Billing usage alerts" }),
    )
    expect(await canvas.findByText("2 projects selected")).toBeVisible()
    await userEvent.click(canvas.getByRole("button", { name: "Delete" }))
    await waitFor(() =>
      expect(canvas.queryByText("2 projects selected")).toBeNull(),
    )
    expect(
      canvas.getByRole("region", { name: "In Progress" }),
    ).toHaveTextContent("No projects")
    expect(canvas.queryByText("Orbit analytics redesign")).toBeNull()
    expect(canvas.queryByText("Billing usage alerts")).toBeNull()
  },
})

export const BoardCreateProject = meta.story({
  name: "Create project on board",
  render: () => <Project01 />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Display options" }),
    )
    await userEvent.click(
      await screen.findByRole("menuitemradio", { name: "Board" }),
    )
    await waitFor(() =>
      expect(
        document.querySelector('[data-slot="project-board"]'),
      ).not.toBeNull(),
    )
    await userEvent.click(
      canvas.getByRole("button", { name: "Add project to Planned" }),
    )
    await waitFor(() =>
      expect(
        screen.getByRole("dialog", { name: "New project" }),
      ).toBeVisible(),
    )
    expect(screen.getByRole("button", { name: "Planned" })).toBeVisible()
    await userEvent.type(
      screen.getByRole("textbox", { name: "Project name" }),
      "Board onboarding",
    )
    await userEvent.click(
      screen.getByRole("button", { name: "Create project" }),
    )
    await waitFor(() =>
      expect(screen.queryByRole("dialog", { name: "New project" })).toBeNull(),
    )
    await waitFor(() =>
      expect(
        canvas.getByRole("textbox", { name: "Project name" }),
      ).toHaveValue("Board onboarding"),
    )
    const backLink = canvas
      .getAllByRole("link", { name: "Projects" })
      .find((link) => link.getAttribute("data-slot") === "breadcrumb-link")
    await userEvent.click(backLink as HTMLElement)
    await waitFor(() =>
      expect(
        document.querySelector('[data-slot="project-board"]'),
      ).not.toBeNull(),
    )
    expect(canvas.getByRole("region", { name: "Planned" })).toHaveTextContent(
      "Board onboarding",
    )
  },
})
