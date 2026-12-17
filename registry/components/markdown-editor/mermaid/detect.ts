const MERMAID_HEADER =
  /^(?:flowchart(?:\s+\w+)?|graph(?:\s+(?:TB|TD|BT|RL|LR))?|swimlane|agentflow|sequenceDiagram|classDiagram(?:-v2)?|stateDiagram(?:-v2)?|erDiagram|journey|gantt|pie|quadrantChart|requirementDiagram|gitGraph|C4(?:Context|Container|Component|Dynamic|Deployment)|mindmap|timeline|zenuml|sankey(?:-beta)?|xychart(?:-beta)?|block(?:-beta)?|packet(?:-beta)?|architecture(?:-beta)?|kanban|radar(?:-beta)?|treemap(?:-beta)?|ishikawa|eventmodeling|treeView|usecase|venn|cynefin|wardley(?:-beta)?|railroad(?:Ebnf|Abnf|Peg)?|json(?:-beta)?|yaml(?:-beta)?|info)(?=\s|$)/

const AUTO_LANGUAGES = new Set(["", "text", "txt", "plain", "plaintext"])

export function isMermaidDiagram(source: string) {
  const lines = source.replace(/\r\n?/g, "\n").split("\n")
  let index = 0

  while (index < lines.length && lines[index].trim() === "") {
    index += 1
  }

  if (lines[index]?.trim() === "---") {
    index += 1
    while (index < lines.length && lines[index].trim() !== "---") {
      index += 1
    }
    index += 1
  }

  for (; index < lines.length; index += 1) {
    const line = lines[index].trim()
    if (!line || line.startsWith("%%")) {
      continue
    }
    return MERMAID_HEADER.test(line)
  }

  return false
}

export function isAutoDetectableLanguage(language: unknown) {
  if (language == null) {
    return true
  }
  return typeof language === "string"
    ? AUTO_LANGUAGES.has(language.trim().toLowerCase())
    : false
}

export function extractMermaidPaste(text: string) {
  const normalized = text.replace(/\r\n?/g, "\n").trim()
  if (!normalized) {
    return null
  }

  const fence = /^(`{3,}|~{3,})([^\n]*)\n([\s\S]*?)\n?\1$/.exec(normalized)
  if (fence) {
    const info = fence[2].trim().toLowerCase()
    const body = fence[3].trim()
    if (info === "mermaid") {
      return body
    }
    if (isAutoDetectableLanguage(info) && isMermaidDiagram(body)) {
      return body
    }
    return null
  }

  return isMermaidDiagram(normalized) ? normalized : null
}
