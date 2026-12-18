import { useState, type MouseEvent } from "react"
import { expect, waitFor } from "storybook/test"

import preview from "../../../.storybook/preview"
import { Dashboard01 } from "./dashboard-01"
import { Issues01 } from "../issues-01/issues-01"
import { Project01 } from "../project-01/project-01"

type ConceptScreen = "dashboard" | "issues" | "projects"

const screenByHref: Record<string, ConceptScreen> = {
  "#dashboard": "dashboard",
  "#issues": "issues",
  "#projects": "projects",
}

function WorkspaceConcept() {
  const [screen, setScreen] = useState<ConceptScreen>("dashboard")

  function handleClickCapture(event: MouseEvent<HTMLDivElement>) {
    const target = event.target
    if (!(target instanceof Element)) {
      return
    }
    const link = target.closest('[data-slot="sidebar"] a')
    if (!(link instanceof HTMLAnchorElement)) {
      return
    }
    const nextScreen = screenByHref[link.getAttribute("href") ?? ""]
    if (!nextScreen) {
      return
    }
    event.preventDefault()
    setScreen(nextScreen)
  }

  return (
    <div onClickCapture={handleClickCapture}>
      {screen === "dashboard" ? (
        <Dashboard01 />
      ) : screen === "issues" ? (
        <Issues01 />
      ) : (
        <Project01 />
      )}
    </div>
  )
}

const meta = preview.meta({
  title: "Block/Application/Concept",
  component: WorkspaceConcept,
  parameters: {
    layout: "fullscreen",
  },
})

export const Workspace = meta.story({
  name: "Workspace",
  render: () => <WorkspaceConcept />,
  play: async ({ canvas, userEvent }) => {
    expect(
      canvas.getByRole("heading", { name: "Dashboard", level: 1 }),
    ).toBeVisible()
    if (window.matchMedia("(max-width: 767px)").matches) {
      return
    }
    await userEvent.click(canvas.getByRole("link", { name: "Issues" }))
    await waitFor(() =>
      expect(
        canvas.getByRole("heading", { name: "Issues", level: 1 }),
      ).toBeVisible(),
    )
    await userEvent.click(canvas.getByRole("link", { name: "Projects" }))
    await waitFor(() =>
      expect(
        canvas.getByRole("heading", { name: "Projects", level: 1 }),
      ).toBeVisible(),
    )
    await userEvent.click(canvas.getByRole("link", { name: "Dashboard" }))
    await waitFor(() =>
      expect(
        canvas.getByRole("heading", { name: "Dashboard", level: 1 }),
      ).toBeVisible(),
    )
  },
})
