export async function renderMermaidDiagram(source: string, id: string) {
  const mermaid = (await import("mermaid")).default
  const { svg } = await mermaid.render(id, source, {
    config: {
      startOnLoad: false,
      securityLevel: "strict",
      theme: "base",
    },
  })
  return svg
}
