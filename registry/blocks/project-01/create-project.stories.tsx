import { expect, fireEvent, screen, waitFor } from "storybook/test"

import preview from "../../../.storybook/preview"
import { Project01 } from "./project-01"

const meta = preview.meta({
  title: "Block/Application/Projects",
  component: Project01,
  parameters: {
    layout: "fullscreen",
  },
})

export const CreateProjectProperties = meta.story({
  name: "Create project properties",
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
    await screen.findByRole("dialog", { name: "New project" })
    await userEvent.type(
      screen.getByRole("textbox", { name: "Project name" }),
      "Search relevance",
    )

    await userEvent.click(screen.getByRole("button", { name: "Backlog" }))
    await userEvent.click(
      await screen.findByRole("button", { name: "In Progress" }),
    )
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: "In Progress" }),
      ).toBeVisible(),
    )

    await userEvent.click(screen.getByRole("button", { name: "Priority" }))
    await userEvent.click(await screen.findByRole("button", { name: "High" }))
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "High" })).toBeVisible(),
    )

    await userEvent.click(screen.getByRole("button", { name: "On track" }))
    await userEvent.click(
      await screen.findByRole("button", { name: "At risk" }),
    )
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "At risk" })).toBeVisible(),
    )

    await userEvent.click(screen.getByRole("button", { name: "Luyen Bui" }))
    await userEvent.click(
      await screen.findByRole("button", { name: "Maya Johnson" }),
    )
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: "Maya Johnson" }),
      ).toBeVisible(),
    )

    await userEvent.click(screen.getByRole("button", { name: "Members" }))
    const memberOptions = await screen.findAllByRole("button", {
      name: "Maya Johnson",
    })
    const memberOption = memberOptions.find((button) =>
      button.closest('[data-slot="popover-content"]'),
    )
    expect(memberOption).toBeDefined()
    await userEvent.click(memberOption as HTMLElement)
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "1 member" })).toBeVisible(),
    )

    await userEvent.click(screen.getByRole("button", { name: "Labels" }))
    await userEvent.click(
      await screen.findByRole("checkbox", { name: "Feature" }),
    )
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "1 label" })).toBeVisible(),
    )

    await userEvent.click(
      screen.getByRole("button", { name: "Dependencies" }),
    )
    await userEvent.hover(
      await screen.findByRole("menuitem", { name: "Blocked by..." }),
    )
    fireEvent.click(
      await screen.findByRole("menuitem", { name: "Mobile offline mode" }),
    )
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: "1 dependency" }),
      ).toBeVisible(),
    )

    await userEvent.click(
      screen.getByRole("button", { name: "Create project" }),
    )
    await waitFor(() =>
      expect(
        canvas.getByRole("textbox", { name: "Project name" }),
      ).toHaveValue("Search relevance"),
    )
    expect(canvas.getByRole("button", { name: "In Progress" })).toBeVisible()
    expect(canvas.getByRole("button", { name: "High" })).toBeVisible()
    expect(canvas.getByRole("button", { name: "At risk" })).toBeVisible()
    expect(canvas.getByRole("button", { name: "Maya Johnson" })).toBeVisible()
    expect(canvas.getByRole("button", { name: "1 member" })).toBeVisible()
    expect(
      canvas.getByRole("button", { name: "Edit labels: Feature" }),
    ).toBeVisible()
    expect(canvas.getByRole("button", { name: "1 dependency" })).toBeVisible()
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
    const dialog = screen.getByRole("dialog", { name: "New project" })
    expect(dialog.querySelector(".lucide-box")).not.toBeNull()
    const description = screen.getByRole("textbox", {
      name: "Project description",
    })
    expect(description).toBeVisible()
    expect(dialog.querySelector('[aria-label="Drag to reorder"]')).toBeNull()
    expect(screen.getByRole("button", { name: "Backlog" })).toBeVisible()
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
    await userEvent.click(description)
    await userEvent.keyboard("Scope and goals")
    await userEvent.click(screen.getByRole("button", { name: "Add" }))
    await waitFor(() =>
      expect(
        document.querySelector('[data-slot="create-milestone-editor"]'),
      ).not.toBeNull(),
    )
    expect(
      screen.getByRole("dialog", { name: "New project" }),
    ).toBeVisible()
    expect(
      screen.queryByRole("dialog", { name: "Create milestone" }),
    ).toBeNull()
    expect(
      document
        .querySelector('[data-slot="create-milestone-editor"]')
        ?.querySelector('[aria-label="Drag to reorder"]'),
    ).toBeNull()
    await userEvent.type(
      screen.getByRole("textbox", { name: "Milestone name" }),
      "Search index",
    )
    const milestoneDescription = screen.getByRole("textbox", {
      name: "Milestone description",
    })
    await userEvent.click(milestoneDescription)
    await userEvent.keyboard("Ship the index")
    await userEvent.click(
      screen.getByRole("button", { name: "Add milestone" }),
    )
    await waitFor(() =>
      expect(
        document.querySelector('[data-slot="create-milestone-editor"]'),
      ).toBeNull(),
    )
    expect(screen.getByText("Search index")).toBeVisible()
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
    expect(canvas.getByRole("button", { name: "Backlog" })).toBeVisible()
    expect(canvas.getByText("0 of 0 issues")).toBeVisible()
    expect(
      canvas.getByRole("textbox", { name: "Project description" }),
    ).toHaveTextContent("Scope and goals")
    expect(
      canvas.getByRole("region", { name: "Milestones" }),
    ).toHaveTextContent("Search index")
    expect(
      canvas
        .getByLabelText("Drag to reorder")
        .closest(".markdown-editor-drag-handle"),
    ).not.toBeNull()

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
      canvas.getByRole("region", { name: "Backlog" }),
    ).toHaveTextContent("Search relevance")
  },
})
