import { Extension } from "@tiptap/core"
import CodeBlock from "@tiptap/extension-code-block"
import {
  Plugin,
  PluginKey,
  TextSelection,
  type Transaction,
} from "@tiptap/pm/state"
import type { EditorView } from "@tiptap/pm/view"
import { ReactNodeViewRenderer } from "@tiptap/react"

import { MermaidCodeBlockView } from "./code-block-view"
import {
  extractMermaidPaste,
  isAutoDetectableLanguage,
  isMermaidDiagram,
} from "./detect"

export const MermaidCodeBlock = CodeBlock.extend({
  parseMarkdown: (token, helpers) => {
    if (
      token.raw?.startsWith("```") === false &&
      token.raw?.startsWith("~~~") === false &&
      token.codeBlockStyle !== "indented"
    ) {
      return []
    }

    const content = token.text ?? ""
    const language =
      isAutoDetectableLanguage(token.lang) && isMermaidDiagram(content)
        ? "mermaid"
        : token.lang || null

    return helpers.createNode(
      "codeBlock",
      { language },
      token.text ? [helpers.createTextNode(token.text)] : [],
    )
  },
  addNodeView() {
    return ReactNodeViewRenderer(MermaidCodeBlockView)
  },
})

function insertMermaidBlock(view: EditorView, source: string) {
  const { state } = view
  const { selection, schema } = state
  const { $from } = selection
  const node = schema.nodes.codeBlock.create(
    { language: "mermaid" },
    schema.text(source),
  )
  const transaction = state.tr

  if (
    selection.empty &&
    $from.parent.isTextblock &&
    $from.parent.content.size === 0
  ) {
    const start = $from.before($from.depth)
    const end = $from.after($from.depth)
    transaction.replaceWith(start, end, node)
    transaction.setSelection(
      TextSelection.create(transaction.doc, start + 1 + source.length),
    )
  } else {
    transaction.replaceSelectionWith(node)
  }

  transaction.setMeta("paste", true)
  view.dispatch(transaction)
}

function handleMermaidPaste(view: EditorView, event: ClipboardEvent) {
  if (!view.editable) {
    return false
  }
  const text = event.clipboardData?.getData("text/plain")
  if (!text) {
    return false
  }
  const source = extractMermaidPaste(text)
  if (!source) {
    return false
  }
  const { $from } = view.state.selection
  if ($from.parent.type.name === "codeBlock") {
    return false
  }
  insertMermaidBlock(view, source)
  return true
}

export const MermaidDetection = Extension.create({
  name: "mermaidDetection",
  addProseMirrorPlugins() {
    return [
      new Plugin({
        key: new PluginKey("mermaidDetection"),
        props: {
          handlePaste: handleMermaidPaste,
        },
        appendTransaction: (transactions, _oldState, newState) => {
          if (!transactions.some((transaction) => transaction.docChanged)) {
            return null
          }
          let next: Transaction | null = null
          newState.doc.descendants((node, pos) => {
            if (node.type.name !== "codeBlock") {
              return
            }
            if (node.attrs.language === "mermaid") {
              return
            }
            if (!isAutoDetectableLanguage(node.attrs.language)) {
              return
            }
            if (!isMermaidDiagram(node.textContent)) {
              return
            }
            if (!next) {
              next = newState.tr
            }
            next.setNodeMarkup(pos, undefined, {
              ...node.attrs,
              language: "mermaid",
            })
          })
          return next
        },
      }),
    ]
  },
})
