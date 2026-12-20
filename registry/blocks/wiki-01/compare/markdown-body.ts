export type WikiBlockKind =
  | "heading"
  | "paragraph"
  | "list"
  | "quote"
  | "code"

export type WikiBlock = {
  kind: WikiBlockKind
  text: string
  level?: number
  marker?: string
}

export function plainText(value: string) {
  return value
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\[\[([^\]]+)\]\]/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/__([^_]+)__/g, "$1")
    .replace(/(^|[^*])\*([^*]+)\*/g, "$1$2")
    .replace(/(^|[^_])_([^_]+)_/g, "$1$2")
    .replace(/\s+/g, " ")
    .trim()
}

export function parseWikiBody(body: string): WikiBlock[] {
  const lines = body.replace(/\r\n/g, "\n").split("\n")
  const blocks: WikiBlock[] = []
  let index = 0

  while (index < lines.length) {
    const line = lines[index]
    if (!line.trim()) {
      index += 1
      continue
    }

    if (/^\s*```/.test(line)) {
      index += 1
      const code: string[] = []
      while (index < lines.length && !/^\s*```/.test(lines[index])) {
        code.push(lines[index])
        index += 1
      }
      index += 1
      const text = code.join("\n")
      if (text) {
        blocks.push({ kind: "code", text })
      }
      continue
    }

    const heading = line.match(/^(#{1,6})\s+(.*)$/)
    if (heading) {
      blocks.push({
        kind: "heading",
        level: heading[1].length,
        text: plainText(heading[2]),
      })
      index += 1
      continue
    }

    const listItem = line.match(/^(\s*)([-*+]|\d+[.)])\s+(.*)$/)
    if (listItem) {
      const marker = /^[-*+]$/.test(listItem[2]) ? "•" : listItem[2]
      blocks.push({
        kind: "list",
        marker,
        text: plainText(listItem[3]),
      })
      index += 1
      continue
    }

    const quote = line.match(/^>\s?(.*)$/)
    if (quote) {
      blocks.push({ kind: "quote", text: plainText(quote[1]) })
      index += 1
      continue
    }

    const paragraph = [line.trim()]
    index += 1
    while (index < lines.length) {
      const next = lines[index]
      if (
        !next.trim() ||
        /^(#{1,6})\s+/.test(next) ||
        /^\s*```/.test(next) ||
        /^(\s*)([-*+]|\d+[.)])\s+/.test(next) ||
        /^>\s?/.test(next)
      ) {
        break
      }
      paragraph.push(next.trim())
      index += 1
    }
    blocks.push({ kind: "paragraph", text: plainText(paragraph.join(" ")) })
  }

  return blocks.filter((block) => block.text.length > 0)
}
