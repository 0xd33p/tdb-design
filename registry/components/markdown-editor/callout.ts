import { Node, createBlockMarkdownSpec, mergeAttributes } from "@tiptap/core"

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    callout: {
      setCallout: () => ReturnType
    }
  }
}

const calloutMarkdown = createBlockMarkdownSpec({
  nodeName: "callout",
  content: "block",
  defaultAttributes: { tone: "info" },
  allowedAttributes: ["tone"],
})

export const Callout = Node.create({
  name: "callout",
  group: "block",
  content: "block+",
  defining: true,
  isolating: true,
  addAttributes() {
    return {
      tone: {
        default: "info",
      },
    }
  },
  parseHTML() {
    return [{ tag: 'div[data-type="callout"]' }]
  },
  renderHTML({ HTMLAttributes }) {
    return [
      "div",
      mergeAttributes(HTMLAttributes, { "data-type": "callout" }),
      0,
    ]
  },
  addCommands() {
    return {
      setCallout:
        () =>
        ({ commands }) =>
          commands.toggleWrap("callout"),
    }
  },
  ...calloutMarkdown,
})
