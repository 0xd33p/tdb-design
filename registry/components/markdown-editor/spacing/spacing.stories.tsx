import { expect, fn, waitFor } from "storybook/test"

import preview from "../../../../.storybook/preview"
import { MarkdownEditor } from "../markdown-editor"
import { spacingMarkdown } from "./fixture"
import {
  elementWithText,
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

export const BlockSpacing = meta.story({
  args: {
    value: spacingMarkdown,
  },
  play: async ({ canvas }) => {
    const editor = canvas.getByRole("textbox", { name: "Editor" })
    const editorStyle = getComputedStyle(editor)
    expect(editorStyle.fontSize).toBe("14px")
    expectPixels(parseFloat(editorStyle.lineHeight), 14 * 1.65)

    const headingOne = elementWithText<HTMLHeadingElement>(
      editor,
      "h1",
      "Heading one",
    )
    const headingTwo = elementWithText<HTMLHeadingElement>(
      editor,
      "h2",
      "Heading two",
    )
    const headingThree = elementWithText<HTMLHeadingElement>(
      editor,
      "h3",
      "Heading three",
    )
    expect(headingOne).toBe(editor.firstElementChild)
    expectPixels(marginTop(headingOne), 0)

    const firstParagraph = elementWithText<HTMLParagraphElement>(
      editor,
      ":scope > p",
      "First paragraph with bold text.",
    )
    const secondParagraph = elementWithText<HTMLParagraphElement>(
      editor,
      ":scope > p",
      "Second paragraph directly after the first.",
    )
    expectGap(headingOne, firstParagraph, 8)
    expectGap(firstParagraph, secondParagraph, 12)
    expectPixels(marginTop(headingTwo), 28)
    expectGap(secondParagraph, headingTwo, 28)

    const lists = [...editor.querySelectorAll<HTMLUListElement>(":scope > ul")]
    const bulletList = requireElement(
      lists.find((list) => list.getAttribute("data-type") !== "taskList") ??
        null,
      "bullet list",
    )
    const taskList = requireElement(
      lists.find((list) => list.getAttribute("data-type") === "taskList") ??
        null,
      "task list",
    )
    expectGap(headingTwo, bulletList, 8)

    const listItems = [...bulletList.children]
    expect(listItems).toHaveLength(2)
    const firstItem = requireElement(listItems[0] ?? null, "first item")
    const firstItemParagraphs = [...firstItem.querySelectorAll(":scope > p")]
    expect(firstItemParagraphs).toHaveLength(2)
    expectGap(
      requireElement(firstItemParagraphs[0] ?? null, "first item paragraph"),
      requireElement(
        firstItemParagraphs[1] ?? null,
        "first item second paragraph",
      ),
      12,
    )

    const secondItem = requireElement(listItems[1] ?? null, "second item")
    expectGap(firstItem, secondItem, 6)

    const nestedList = requireElement(
      secondItem.querySelector(":scope > ul"),
      "nested list",
    )
    const nestedItems = [...nestedList.children]
    expect(nestedItems).toHaveLength(2)
    expectGap(
      requireElement(nestedItems[0] ?? null, "nested item one"),
      requireElement(nestedItems[1] ?? null, "nested item two"),
      6,
    )

    expectGap(bulletList, taskList, 12)
    const taskItems = [...taskList.children]
    expect(taskItems).toHaveLength(2)
    const openTask = requireElement(taskItems[0] ?? null, "open task")
    expectGap(
      openTask,
      requireElement(taskItems[1] ?? null, "done task"),
      6,
    )
    const checkbox = requireElement(
      openTask.querySelector("input"),
      "checkbox",
    )
    const taskText = requireElement(openTask.querySelector("p"), "task text")
    const checkboxBox = checkbox.getBoundingClientRect()
    const taskTextBox = taskText.getBoundingClientRect()
    expectPixels(
      checkboxBox.top +
        checkboxBox.height / 2 -
        (taskTextBox.top + taskTextBox.height / 2),
      0,
    )

    expectPixels(marginTop(headingThree), 20)
    expectGap(taskList, headingThree, 20)

    const quote = requireElement(
      editor.querySelector(":scope > blockquote"),
      "blockquote",
    )
    expectGap(headingThree, quote, 8)
    const quoteParagraphs = [...quote.querySelectorAll(":scope > p")]
    expect(quoteParagraphs).toHaveLength(2)
    expectGap(
      requireElement(quoteParagraphs[0] ?? null, "quoted paragraph one"),
      requireElement(quoteParagraphs[1] ?? null, "quoted paragraph two"),
      12,
    )

    const callout = requireElement(
      editor.querySelector(':scope > [data-type="callout"]'),
      "callout",
    )
    expectGap(quote, callout, 12)
    const calloutParagraphs = [...callout.querySelectorAll(":scope > p")]
    expect(calloutParagraphs).toHaveLength(2)
    expectGap(
      requireElement(calloutParagraphs[0] ?? null, "callout paragraph one"),
      requireElement(calloutParagraphs[1] ?? null, "callout paragraph two"),
      12,
    )

    const collapsible = requireElement(
      editor.querySelector(":scope > .markdown-editor-collapsible"),
      "collapsible section",
    )
    expectGap(callout, collapsible, 12)
    const collapsibleContent = requireElement(
      collapsible.querySelector(".markdown-editor-collapsible-content"),
      "collapsible content",
    )
    const collapsibleTitle = requireElement(
      collapsible.querySelector(".markdown-editor-collapsible-title"),
      "collapsible title",
    )
    const collapsibleParagraphs = [
      ...collapsibleContent.querySelectorAll(":scope > p"),
    ]
    expect(collapsibleParagraphs).toHaveLength(2)
    const sectionBodyFirst = requireElement(
      collapsibleParagraphs[0] ?? null,
      "section body first",
    )
    expectGap(collapsibleTitle, sectionBodyFirst, 8)
    expectGap(
      sectionBodyFirst,
      requireElement(collapsibleParagraphs[1] ?? null, "section body second"),
      12,
    )

    const codeBlocks = [
      ...editor.querySelectorAll('[data-slot="markdown-code-block"]'),
    ].map((block) => requireElement(block.parentElement, "code block wrapper"))
    expect(codeBlocks).toHaveLength(2)
    const codeBlock = requireElement(codeBlocks[0] ?? null, "code block")
    const mermaidBlock = requireElement(
      codeBlocks[1] ?? null,
      "mermaid block",
    )
    expectGap(collapsible, codeBlock, 12)
    expectGap(codeBlock, mermaidBlock, 12)

    await waitFor(
      () => {
        expect(
          mermaidBlock.querySelector(
            '[data-slot="markdown-code-block-diagram"] svg',
          ),
        ).not.toBeNull()
      },
      { timeout: 15000 },
    )

    const tableWrapper = requireElement(
      editor.querySelector(":scope > .tableWrapper"),
      "table",
    )
    expectGap(mermaidBlock, tableWrapper, 12)
    const cellParagraph = requireElement(
      tableWrapper.querySelector("td p"),
      "table cell paragraph",
    )
    expectPixels(marginTop(cellParagraph), 0)

    const separator = requireElement(
      editor.querySelector(":scope > hr"),
      "horizontal rule",
    )
    expectGap(tableWrapper, separator, 12)

    const closingParagraph = elementWithText<HTMLParagraphElement>(
      editor,
      ":scope > p",
      "Closing paragraph.",
    )
    expectGap(separator, closingParagraph, 12)
  },
})
