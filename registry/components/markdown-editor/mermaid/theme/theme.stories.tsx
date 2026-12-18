import { expect, fn, waitFor } from "storybook/test"

import preview from "../../../../../.storybook/preview"
import { MarkdownEditor } from "../../markdown-editor"

const meta = preview.meta({
  title: "Component/Application/Markdown Editor Theme",
  component: MarkdownEditor,
  args: {
    value: "",
    onChange: fn(),
    className: "max-w-2xl rounded-xl border bg-card p-3",
  },
})

function resolvedColor(value: string) {
  const host = document.createElement("div")
  host.className = "markdown-editor-code-block"
  const probe = document.createElement("span")
  probe.style.color = value
  host.append(probe)
  document.body.append(host)
  const color = getComputedStyle(probe).color
  host.remove()
  return color
}

export const ThemeTokens = meta.story({
  args: {
    value: [
      "```mermaid\nflowchart LR\n  A --> B\n```",
      "```mermaid\njourney\n  title Visit\n  section Start\n  Find: 5: User\n```",
      "```mermaid\npie title Shares\n  \"Alpha\" : 60\n  \"Beta\" : 40\n```",
    ].join("\n\n"),
    editable: false,
  },
  play: async ({ canvas, userEvent }) => {
    const editor = canvas.getByRole("textbox", { name: "Editor" })
    const wrappers = [
      ...editor.querySelectorAll<HTMLElement>(
        '[data-slot="markdown-code-block"]',
      ),
    ]
    expect(wrappers).toHaveLength(3)

    for (const wrapper of wrappers) {
      const block = wrapper.querySelector<HTMLElement>('[data-slot="code-block"]')
      const viewButton = wrapper.querySelector<HTMLButtonElement>(
        'button[aria-label="View diagram"]',
      )
      if (!block || !viewButton) {
        throw new Error("Missing code block toolbar")
      }
      await userEvent.hover(block)
      await userEvent.click(viewButton)
    }

    await waitFor(
      () =>
        expect(
          wrappers.every(
            (wrapper) =>
              wrapper.querySelector(
                '[data-slot="markdown-code-block-diagram"] svg',
              ) !== null,
          ),
        ).toBe(true),
      { timeout: 15000 },
    )

    const [flowchart, journey, pie] = wrappers
    const arrowhead = flowchart.querySelector(".marker")
    const face = journey.querySelector(".face")
    const slice = pie.querySelector(
      '[data-slot="markdown-code-block-diagram"] path',
    )
    if (!arrowhead || !face || !slice) {
      throw new Error("Missing diagram elements")
    }

    expect(getComputedStyle(arrowhead).fill).toBe(
      resolvedColor("var(--muted-foreground)"),
    )
    expect(getComputedStyle(face).stroke).toBe(resolvedColor("var(--border)"))
    expect(getComputedStyle(slice).fill).toBe(
      resolvedColor("color-mix(in oklab, var(--chart-1) 32%, var(--card))"),
    )
  },
})

export const MindmapTokens = meta.story({
  args: {
    value: "```mermaid\nmindmap\n  root((Summer Trip))\n    Packing\n      Passport\n    Activities\n      Hiking\n```",
    editable: false,
  },
  play: async ({ canvas, userEvent }) => {
    const editor = canvas.getByRole("textbox", { name: "Editor" })
    const wrapper = editor.querySelector<HTMLElement>(
      '[data-slot="markdown-code-block"]',
    )
    const block = wrapper?.querySelector<HTMLElement>('[data-slot="code-block"]')
    const viewButton = wrapper?.querySelector<HTMLButtonElement>(
      'button[aria-label="View diagram"]',
    )
    if (!wrapper || !block || !viewButton) {
      throw new Error("Missing code block toolbar")
    }
    await userEvent.hover(block)
    await userEvent.click(viewButton)
    await waitFor(
      () =>
        expect(
          wrapper.querySelector(
            '[data-slot="markdown-code-block-diagram"] svg',
          ),
        ).not.toBeNull(),
      { timeout: 15000 },
    )

    const rootFill = wrapper.querySelector(".section-root .node-bkg")
    const rootLabel = wrapper.querySelector(
      ".section-root .mindmap-node-label",
    )
    const edge = wrapper.querySelector(".mindmap-edges .edge")
    const nodeFill = wrapper.querySelector(
      ".mindmap-node:not(.section-root) .node-bkg",
    )
    const nodeLine = wrapper.querySelector(
      ".mindmap-node:not(.section-root) line",
    )
    if (!rootFill || !rootLabel || !edge || !nodeFill || !nodeLine) {
      throw new Error("Missing mindmap elements")
    }

    expect(getComputedStyle(rootFill).fill).toBe(
      resolvedColor("var(--primary)"),
    )
    expect(getComputedStyle(rootLabel).fill).toBe(
      resolvedColor("var(--primary-foreground)"),
    )
    expect(getComputedStyle(edge).stroke).toBe(
      resolvedColor(
        "color-mix(in oklab, var(--mermaid-series-1) 55%, var(--foreground))",
      ),
    )
    expect(getComputedStyle(nodeFill).fill).toBe(
      resolvedColor("var(--mermaid-series-soft-1)"),
    )
    expect(getComputedStyle(nodeFill).stroke).toBe(
      resolvedColor(
        "color-mix(in oklab, var(--mermaid-series-1) 55%, var(--foreground))",
      ),
    )
    expect(getComputedStyle(nodeLine).stroke).toBe(
      resolvedColor(
        "color-mix(in oklab, var(--mermaid-series-1) 55%, var(--foreground))",
      ),
    )
  },
})
