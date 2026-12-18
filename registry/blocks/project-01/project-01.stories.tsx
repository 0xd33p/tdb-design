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

export const ProjectList = meta.story({
  name: "Project List",
  render: () => <Project01 />,
  play: async ({ canvas, userEvent }) => {
    expect(
      canvas.getByRole("heading", { name: "Projects", level: 1 }),
    ).toBeVisible()
    if (!window.matchMedia("(max-width: 767px)").matches) {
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
    expect(canvas.getByRole("region", { name: "Activity" })).toHaveTextContent(
      "Maya Johnson created",
    )
  },
})

export const ProjectDetail = meta.story({
  name: "Project Detail",
  render: () => <Project01 defaultView="detail" defaultProjectId="orbit-analytics" />,
  play: async ({ canvas }) => {
    expect(
      canvas.getByRole("textbox", { name: "Project name" }),
    ).toHaveValue("Orbit analytics redesign")
    expect(
      canvas.getByRole("textbox", { name: "Project description" }),
    ).toBeVisible()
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
      canvas.getByRole("combobox", { name: "Filter projects by status" }),
    )
    await userEvent.click(
      await screen.findByRole("option", { name: "Completed" }),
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
      canvas.getByRole("combobox", { name: "Filter projects by status" }),
    )
    await userEvent.click(
      await screen.findByRole("option", { name: "All projects" }),
    )
    await waitFor(() =>
      expect(canvas.getByRole("region", { name: "In Progress" })).toBeVisible(),
    )
  },
})

export const CreateProject = meta.story({
  name: "Create project",
  render: () => <Project01 />,
  play: async ({ canvas, userEvent }) => {
    const newProjectButtons = canvas.getAllByRole("button", {
      name: "New project",
    })
    const toolbarButton = newProjectButtons.find(
      (button) => button.getAttribute("data-slot") === "button",
    )
    expect(toolbarButton).toBeDefined()
    await userEvent.click(toolbarButton as HTMLElement)
    await waitFor(() => {
      expect(
        screen.getByRole("dialog", { name: "New project" }),
      ).toBeVisible()
    })
    const submit = screen.getByRole("button", { name: "Create project" })
    await expect(submit).toBeDisabled()
    await userEvent.type(
      screen.getByRole("textbox", { name: "Project name" }),
      "Search relevance",
    )
    await userEvent.type(
      screen.getByRole("textbox", { name: "Project summary" }),
      "Improve results across docs and issues.",
    )
    await expect(submit).toBeEnabled()
    await userEvent.click(submit)
    await waitFor(() =>
      expect(screen.queryByRole("dialog", { name: "New project" })).toBeNull(),
    )
    await waitFor(() =>
      expect(
        canvas.getByRole("textbox", { name: "Project name" }),
      ).toHaveValue("Search relevance"),
    )
    expect(canvas.getByRole("button", { name: "Planned" })).toBeVisible()
    expect(canvas.getByText("0 of 0 issues")).toBeVisible()

    const backLink = canvas
      .getAllByRole("link", { name: "Projects" })
      .find((link) => link.getAttribute("data-slot") === "breadcrumb-link")
    expect(backLink).toBeVisible()
    await userEvent.click(backLink as HTMLElement)
    await waitFor(() =>
      expect(
        canvas.getByRole("heading", { name: "Projects", level: 1 }),
      ).toBeVisible(),
    )
    expect(
      canvas.getByRole("region", { name: "Planned" }),
    ).toHaveTextContent("Search relevance")
  },
})
