import { useId, useRef, useState } from "react"
import {
  NodeViewContent,
  NodeViewWrapper,
  type ReactNodeViewProps,
} from "@tiptap/react"
import { CodeBlock } from "@/components/ui/code-block"

import { isMermaidDiagram } from "./detect"
import { MermaidDiagram } from "./diagram"
import { renderMermaidDiagram } from "./render"
import { CodeBlockToolbar } from "./toolbar"

type DiagramState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "ready"; svg: string }
  | { status: "error"; message: string }

function errorMessage(error: unknown) {
  if (error instanceof Error) {
    const firstLine = error.message.split("\n").find((line) => line.trim())
    return firstLine?.trim() || "Could not render diagram"
  }
  return "Could not render diagram"
}

export function MermaidCodeBlockView({
  node,
  editor,
  deleteNode,
}: ReactNodeViewProps) {
  const code = node.textContent
  const language =
    typeof node.attrs.language === "string" ? node.attrs.language : ""
  const isMermaid = language === "mermaid" || isMermaidDiagram(code)
  const [mode, setMode] = useState<"code" | "diagram">("code")
  const [diagram, setDiagram] = useState<DiagramState>({ status: "idle" })
  const requestRef = useRef(0)
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "")

  function showCode() {
    requestRef.current += 1
    setMode("code")
  }

  function showDiagram(attempt: number) {
    setMode("diagram")
    setDiagram({ status: "loading" })
    void renderMermaidDiagram(code, `mermaid-${id}-${attempt}`).then(
      (svg) => {
        if (requestRef.current === attempt) {
          setDiagram({ status: "ready", svg })
        }
      },
      (error: unknown) => {
        if (requestRef.current === attempt) {
          setDiagram({ status: "error", message: errorMessage(error) })
        }
      },
    )
  }

  function togglePreview() {
    if (mode === "diagram") {
      showCode()
      return
    }
    const attempt = requestRef.current + 1
    requestRef.current = attempt
    showDiagram(attempt)
  }

  const previewing = mode === "diagram"

  return (
    <NodeViewWrapper
      data-slot="markdown-code-block"
      className="markdown-editor-code-block"
      data-language={language || undefined}
      data-preview={previewing ? "true" : undefined}
    >
      <CodeBlock className="w-full">
        <CodeBlockToolbar
          code={code}
          isMermaid={isMermaid}
          previewing={previewing}
          canDelete={editor.isEditable}
          onTogglePreview={togglePreview}
          onDelete={deleteNode}
        />
        <pre
          data-slot="markdown-code-block-source"
          hidden={previewing}
          className="markdown-editor-code-block-source"
        >
          <NodeViewContent<"code"> as="code" style={{ whiteSpace: "pre" }} />
        </pre>
        {previewing ? (
          <div contentEditable={false}>
            {diagram.status === "ready" ? (
              <MermaidDiagram svg={diagram.svg} />
            ) : diagram.status === "error" ? (
              <div
                role="alert"
                className="markdown-editor-code-block-error px-4 py-5 text-xs text-muted-foreground"
              >
                {diagram.message}
              </div>
            ) : (
              <div
                role="status"
                className="flex min-h-28 items-center justify-center px-4 py-5 text-xs text-muted-foreground"
              >
                Rendering diagram...
              </div>
            )}
          </div>
        ) : null}
      </CodeBlock>
    </NodeViewWrapper>
  )
}
