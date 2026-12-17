import { Node as TiptapNode } from "@tiptap/core"

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    collapsibleSection: {
      setCollapsibleSection: () => ReturnType
    }
  }
}

function titleText(node: { content?: { text?: string }[] } | undefined) {
  return (node?.content ?? [])
    .map((child) => child.text ?? "")
    .join("")
    .trim()
}

export const CollapsibleTitle = TiptapNode.create({
  name: "collapsibleTitle",
  content: "text*",
  defining: true,
  isolating: true,
  parseHTML() {
    return [{ tag: 'div[data-type="collapsibleTitle"]' }]
  },
  renderHTML() {
    return [
      "div",
      { "data-type": "collapsibleTitle", class: "markdown-editor-collapsible-title" },
      0,
    ]
  },
})

export const CollapsibleSection = TiptapNode.create({
  name: "collapsibleSection",
  group: "block",
  content: "collapsibleTitle block+",
  defining: true,
  isolating: true,
  parseHTML() {
    return [{ tag: 'div[data-type="collapsibleSection"]' }]
  },
  renderHTML() {
    return ["div", { "data-type": "collapsibleSection" }, 0]
  },
  addNodeView() {
    return ({ editor }) => {
      const dom = document.createElement("div")
      dom.setAttribute("data-type", "collapsibleSection")
      dom.className = "markdown-editor-collapsible"
      const toggle = document.createElement("button")
      toggle.type = "button"
      toggle.contentEditable = "false"
      const content = document.createElement("div")
      content.className = "markdown-editor-collapsible-content"
      dom.append(toggle, content)

      function setOpen(open: boolean) {
        dom.classList.toggle("is-open", open)
        toggle.textContent = open ? "▾" : "▸"
        toggle.setAttribute(
          "aria-label",
          open ? "Collapse section" : "Expand section",
        )
        toggle.setAttribute("aria-expanded", String(open))
      }

      setOpen(true)
      toggle.addEventListener("click", () => {
        setOpen(!dom.classList.contains("is-open"))
        editor.commands.focus(undefined, { scrollIntoView: false })
      })

      return {
        dom,
        contentDOM: content,
        stopEvent: (event) => toggle.contains(event.target as Node),
        ignoreMutation: (mutation) => {
          if (mutation.type === "selection") {
            return false
          }
          const target = mutation.target
          return (
            toggle.contains(target) ||
            target === dom ||
            !content.contains(target)
          )
        },
      }
    }
  },
  addCommands() {
    return {
      setCollapsibleSection:
        () =>
        ({ state, chain }) => {
          const { $from, $to } = state.selection
          const range = $from.blockRange($to)
          if (!range) {
            return false
          }
          const slice = state.doc.slice(range.start, range.end)
          const body = slice.toJSON().content ?? []
          const title = "Section title"
          return chain()
            .insertContentAt(
              { from: range.start, to: range.end },
              {
                type: "collapsibleSection",
                content: [
                  {
                    type: "collapsibleTitle",
                    content: [{ type: "text", text: title }],
                  },
                  ...(body.length > 0 ? body : [{ type: "paragraph" }]),
                ],
              },
            )
            .setTextSelection({
              from: range.start + 2,
              to: range.start + 2 + title.length,
            })
            .run()
        },
    }
  },
  markdownTokenizer: {
    name: "collapsibleSection",
    level: "block",
    start(src) {
      const match = /^:::details(?:\s|$)/m.exec(src)
      return match ? match.index : -1
    },
    tokenize(src, _tokens, lexer) {
      const match = /^:::details[^\n]*\n([\s\S]*?)\n:::(?:\n|$)/.exec(src)
      if (!match) {
        return
      }
      const content = match[1].trim()
      return {
        type: "collapsibleSection",
        raw: match[0],
        tokens: content ? lexer.blockTokens(content) : [],
      }
    },
  },
  parseMarkdown(token, helpers) {
    const blocks = helpers.parseChildren(token.tokens ?? [])
    const [first, ...rest] = blocks
    const heading = titleText(first)
    const titleNode = helpers.createNode(
      "collapsibleTitle",
      {},
      heading ? [helpers.createTextNode(heading)] : [],
    )
    const body =
      rest.length > 0 ? rest : [helpers.createNode("paragraph", {}, [])]
    return helpers.createNode("collapsibleSection", {}, [titleNode, ...body])
  },
  renderMarkdown(node, helpers) {
    const [title, ...body] = node.content ?? []
    const heading = titleText(title) || "Section title"
    const renderedBody = helpers.renderChildren(body, "\n\n")
    return `:::details\n${heading}\n\n${renderedBody}\n\n:::`
  },
})
