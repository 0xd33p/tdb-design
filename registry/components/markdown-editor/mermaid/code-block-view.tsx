import { useCallback, useId, useRef, useState } from "react"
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

function initialMode(isMermaid: boolean, code: string): "code" | "diagram" {
  return isMermaid && code.trim() ? "diagram" : "code"
}

function DiagramPreview({ source, id }: { source: string; id: string }) {
  const [diagram, setDiagram] = useState<DiagramState>({ status: "loading" })
  const requestRef = useRef(0)

  const startRender = useCallback(
    (container: HTMLDivElement | null) => {
      if (!container) {
        requestRef.current += 1
        return
      }
      const attempt = requestRef.current + 1
      requestRef.current = attempt
      void renderMermaidDiagram(source, `mermaid-${id}-${attempt}`).then(
        (svg) => {
          if (requestRef.current === attempt) {
            setDiagram({ status: "ready", svg })
          }
        },
        (error: unknown) => {
          if (requestRef.current === attempt) {
            setDiagram({
              status: "error",
              message: errorMessage(error),
            })
          }
        },
      )
      return () => {
        if (requestRef.current === attempt) {
          requestRef.current += 1
        }
      }
    },
    [id, source],
  )

  return (
    <div ref={startRender} contentEditable={false}>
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
  )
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
  const [mode, setMode] = useState<"code" | "diagram">(() =>
    initialMode(isMermaid, code),
  )
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const previewing = isMermaid && mode === "diagram"

  function togglePreview() {
    setMode((current) => (current === "diagram" ? "code" : "diagram"))
  }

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
          <DiagramPreview key={code} source={code} id={id} />
        ) : null}
      </CodeBlock>
    </NodeViewWrapper>
  )
}
