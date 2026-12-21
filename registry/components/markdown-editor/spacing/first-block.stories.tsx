import { expect, fn } from "storybook/test"

import preview from "../../../../.storybook/preview"
import { MarkdownEditor } from "../markdown-editor"
import {
  expectGap,
  expectPixels,
  marginTop,
  requireElement,
} from "./assertions"

const meta = preview.meta({
  title: "Component/Application/Markdown Editor",
  component: MarkdownEditor,
  args: {
    value: "",
    onChange: fn(),
    className: "max-w-2xl rounded-xl border bg-card p-3",
  },
})

export const ParagraphFirst = meta.story({
  args: {
    value: "First paragraph\n\nSecond paragraph",
  },
  play: async ({ canvas }) => {
    const editor = canvas.getByRole("textbox", { name: "Editor" })
    const first = requireElement(editor.firstElementChild, "first paragraph")
    const paragraphs = [...editor.querySelectorAll(":scope > p")]
    expect(paragraphs).toHaveLength(2)
    expectPixels(marginTop(first), 0)
    expectGap(first, requireElement(paragraphs[1] ?? null, "second"), 12)
  },
})

export const ListFirst = meta.story({
  args: {
    value: "- First item\n- Second item",
  },
  play: async ({ canvas }) => {
    const editor = canvas.getByRole("textbox", { name: "Editor" })
    const list = requireElement(editor.firstElementChild, "list")
    expectPixels(marginTop(list), 0)
    const items = [...list.children]
    expect(items).toHaveLength(2)
    expectGap(
      requireElement(items[0] ?? null, "first item"),
      requireElement(items[1] ?? null, "second item"),
      6,
    )
  },
})

export const CodeBlockFirst = meta.story({
  args: {
    value: "```ts\nconst ready = true\n```\n\nAfter code.",
  },
  play: async ({ canvas }) => {
    const editor = canvas.getByRole("textbox", { name: "Editor" })
    const first = requireElement(editor.firstElementChild, "first code block")
    expect(
      first.querySelector('[data-slot="markdown-code-block"]'),
    ).not.toBeNull()
    expectPixels(marginTop(first), 0)
    const paragraph = requireElement(
      editor.querySelector(":scope > p"),
      "closing paragraph",
    )
    expectGap(first, paragraph, 12)
  },
})
