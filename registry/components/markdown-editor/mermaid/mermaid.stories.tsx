import { expect, fireEvent, fn, screen, waitFor } from "storybook/test"

import preview from "../../../../.storybook/preview"
import { MarkdownEditor } from "../markdown-editor"

const meta = preview.meta({
  title: "Component/Application/Markdown Editor",
  component: MarkdownEditor,
  args: {
    value: "",
    onChange: fn(),
    className: "max-w-2xl rounded-xl border bg-card p-3",
  },
})

const sequence = `sequenceDiagram
    autonumber
    actor Customer
    participant Shop as Web Shop
    participant Pay as Payment Service
    participant Bank
    Customer->>Shop: Place order
    activate Shop
    Shop->>Pay: Create payment request
    activate Pay
    Pay->>Bank: Authorize card
    Bank-->>Pay: Authorization result
    alt Payment approved
        Pay-->>Shop: Payment confirmed
        Shop-->>Customer: Show receipt
    else Payment declined
        Pay-->>Shop: Payment failed
        Shop-->>Customer: Ask for another card
    end
    deactivate Pay
    deactivate Shop`

function lastMarkdown(onChange: unknown) {
  const calls = (
    onChange as {
      mock: { calls: [string][] }
    }
  ).mock.calls
  return calls[calls.length - 1]?.[0]
}

function codeBlockParts(editor: HTMLElement) {
  const wrapper = editor.querySelector<HTMLElement>(
    '[data-slot="markdown-code-block"]',
  )
  const block = wrapper?.querySelector<HTMLElement>('[data-slot="code-block"]')
  if (!wrapper || !block) {
    throw new Error("Missing code block")
  }
  return { wrapper, block }
}

async function expectDiagram(wrapper: HTMLElement) {
  await waitFor(
    () => {
      const svg = wrapper.querySelector(
        '[data-slot="markdown-code-block-diagram"] svg',
      )
      expect(svg).not.toBeNull()
    },
    { timeout: 15000 },
  )
}

function expectUniformToolbar(
  copyButton: HTMLElement,
  diagramButton: HTMLElement,
  deleteButton: HTMLElement,
) {
  const buttons = [copyButton, diagramButton, deleteButton]
  const boxes = buttons.map((button) => button.getBoundingClientRect())
  const icons = buttons.map((button) => {
    const icon = button.querySelector<SVGElement>("svg")
    if (!icon) {
      throw new Error("Missing toolbar icon")
    }
    return icon.getBoundingClientRect()
  })
  for (const box of boxes) {
    expect(box.width).toBe(boxes[0].width)
    expect(box.height).toBe(boxes[0].height)
  }
  for (const icon of icons) {
    expect(icon.width).toBe(icons[0].width)
    expect(icon.height).toBe(icons[0].height)
  }
}

export const MermaidAutoDetect = meta.story({
  args: {
    value: `\`\`\`\n${sequence}\n\`\`\``,
  },
  play: async ({ args, canvas, userEvent }) => {
    const editor = canvas.getByRole("textbox", { name: "Editor" })
    await expect(editor).toHaveTextContent("sequenceDiagram")
    const { wrapper, block } = codeBlockParts(editor)
    await userEvent.hover(block)
    await expectDiagram(wrapper)
    expect(wrapper).toHaveAttribute("data-preview", "true")
    const codeButton = await canvas.findByRole("button", {
      name: "Show code",
    })
    await expect(codeButton).toHaveAttribute("aria-pressed", "true")
    const copyButton = await canvas.findByRole("button", { name: "Copy" })
    const deleteButton = await canvas.findByRole("button", {
      name: "Delete code block",
    })
    expectUniformToolbar(copyButton, codeButton, deleteButton)
    await userEvent.click(codeButton)
    await waitFor(() =>
      expect(
        wrapper.querySelector('[data-slot="markdown-code-block-source"]'),
      ).toBeVisible(),
    )
    await userEvent.click(editor)
    await userEvent.keyboard("x")
    await waitFor(() =>
      expect(lastMarkdown(args.onChange)).toContain("```mermaid"),
    )
    expect(wrapper).toHaveAttribute("data-language", "mermaid")
  },
})

export const MermaidPaste = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const editor = canvas.getByRole("textbox", { name: "Editor" })
    await userEvent.click(editor)
    const clipboard = new DataTransfer()
    clipboard.setData("text/plain", sequence)
    await fireEvent(
      editor,
      new ClipboardEvent("paste", {
        bubbles: true,
        cancelable: true,
        clipboardData: clipboard,
      }),
    )
    await waitFor(() => {
      const wrapper = editor.querySelector<HTMLElement>(
        '[data-slot="markdown-code-block"]',
      )
      expect(wrapper).not.toBeNull()
      expect(wrapper).toHaveAttribute("data-language", "mermaid")
    })
    await waitFor(() =>
      expect(lastMarkdown(args.onChange)).toContain("```mermaid"),
    )
    const { wrapper, block } = codeBlockParts(editor)
    await userEvent.hover(block)
    await expectDiagram(wrapper)
    expect(wrapper).toHaveAttribute("data-preview", "true")
    const codeButton = await canvas.findByRole("button", {
      name: "Show code",
    })
    await expect(codeButton).toHaveAttribute("aria-pressed", "true")
    await expect(
      wrapper.querySelector('[data-slot="markdown-code-block-diagram"]'),
    ).toHaveTextContent("Web Shop")
  },
})

export const MermaidReadOnly = meta.story({
  args: {
    value: `\`\`\`\n${sequence}\n\`\`\``,
    editable: false,
  },
  play: async ({ canvas, userEvent }) => {
    const editor = canvas.getByRole("textbox", { name: "Editor" })
    await expect(editor).toHaveAttribute("contenteditable", "false")
    const { wrapper, block } = codeBlockParts(editor)
    await userEvent.hover(block)
    await expect(
      canvas.queryByRole("button", { name: "Delete code block" }),
    ).toBeNull()
    await expectDiagram(wrapper)
    expect(wrapper).toHaveAttribute("data-preview", "true")
    const codeButton = await canvas.findByRole("button", {
      name: "Show code",
    })
    await expect(codeButton).toHaveAttribute("aria-pressed", "true")
  },
})

export const MermaidRenderError = meta.story({
  args: {
    value: "```mermaid\ngraph TD\n  A -->\n```",
  },
  play: async ({ canvas }) => {
    const editor = canvas.getByRole("textbox", { name: "Editor" })
    const { wrapper } = codeBlockParts(editor)
    expect(wrapper).toHaveAttribute("data-preview", "true")
    const alert = await screen.findByRole("alert", {}, { timeout: 15000 })
    await expect(alert).toBeVisible()
    expect(wrapper).toContainElement(alert)
  },
})

export const CodeBlockToolbar = meta.story({
  args: {
    value: "```ts\nconst ready = true\n```",
  },
  play: async ({ args, canvas, userEvent }) => {
    const editor = canvas.getByRole("textbox", { name: "Editor" })
    await expect(editor).toHaveTextContent("const ready = true")
    const { wrapper, block } = codeBlockParts(editor)
    await userEvent.hover(block)
    await expect(
      canvas.queryByRole("button", { name: "View diagram" }),
    ).toBeNull()
    await expect(
      canvas.queryByRole("button", { name: "Show code" }),
    ).toBeNull()
    expect(
      wrapper.querySelector('[data-slot="markdown-code-block-diagram"]'),
    ).toBeNull()
    await expect(
      canvas.getByRole("button", { name: "Copy" }),
    ).toBeInTheDocument()
    const copyButton = await canvas.findByRole("button", { name: "Copy" })
    const deleteButton = await canvas.findByRole("button", {
      name: "Delete code block",
    })
    expect(copyButton.getBoundingClientRect().height).toBe(
      deleteButton.getBoundingClientRect().height,
    )
    await userEvent.click(deleteButton)
    await waitFor(() => expect(wrapper).not.toBeInTheDocument())
    await waitFor(() =>
      expect(lastMarkdown(args.onChange) ?? "").not.toContain("const ready"),
    )
  },
})
