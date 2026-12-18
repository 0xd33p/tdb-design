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
  const probe = document.createElement("span")
  probe.style.color = value
  document.body.append(probe)
  const color = getComputedStyle(probe).color
  probe.remove()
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
