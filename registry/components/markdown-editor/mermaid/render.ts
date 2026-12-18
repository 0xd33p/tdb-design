const SERIES = [1, 2, 3, 4, 5].map((slot) => `var(--mermaid-series-${slot})`)
const SOFT_SERIES = [1, 2, 3, 4, 5].map(
  (slot) => `var(--mermaid-series-soft-${slot})`,
)

function cycle(count: number, offset = 0, series = SERIES) {
  return Array.from(
    { length: count },
    (_, index) => series[(index + offset) % series.length],
  )
}

const INK = "var(--mermaid-textColor)"
const LINE = "var(--mermaid-lineColor)"
const BACKGROUND = "var(--mermaid-background)"

const palette = {
  borderColorArray: cycle(12),
  bkgColorArray: cycle(12, 0, SOFT_SERIES),
  seriesColorArray: cycle(20, 0, SOFT_SERIES),
  plotColorArray: cycle(12),
  cScale: cycle(12, 0, SOFT_SERIES),
  cScaleInv: Array.from({ length: 12 }, () => LINE),
  cScaleLabel: Array.from({ length: 12 }, () => INK),
  git: cycle(8),
  gitInv: Array.from({ length: 8 }, () => BACKGROUND),
  gitBranchLabel: Array.from({ length: 8 }, () => INK),
  xyChartPlotColorPalette: cycle(12),
}

export async function renderMermaidDiagram(source: string, id: string) {
  const mermaid = (await import("mermaid")).default
  const { svg } = await mermaid.render(id, source, {
    config: {
      startOnLoad: false,
      securityLevel: "strict",
      theme: "base",
      themeVariables: palette,
    },
  })
  return svg
}
