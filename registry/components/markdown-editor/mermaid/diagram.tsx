type MermaidDiagramProps = {
  svg: string
}

function hasOwnTitle(svg: SVGSVGElement) {
  return [...svg.children].some(
    (child) => child.tagName.toLowerCase() === "title",
  )
}

function labelDiagram(container: HTMLDivElement | null) {
  const svg = container?.querySelector("svg")
  if (!svg || svg.getAttribute("aria-label") || hasOwnTitle(svg)) {
    return
  }
  const kind = svg.getAttribute("aria-roledescription")
  const label = kind ? `Mermaid ${kind} diagram` : "Mermaid diagram"
  svg.setAttribute("aria-label", label)
  const title = document.createElementNS("http://www.w3.org/2000/svg", "title")
  title.textContent = label
  svg.prepend(title)
}

export function MermaidDiagram({ svg }: MermaidDiagramProps) {
  return (
    <div
      ref={labelDiagram}
      data-slot="markdown-code-block-diagram"
      contentEditable={false}
      className="markdown-editor-code-block-diagram flex min-h-28 w-full items-center justify-center overflow-x-auto px-4 py-5"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  )
}
