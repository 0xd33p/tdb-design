import type { CSSProperties } from "react"

export const HOUR_HEIGHT = 48
const MIN_BLOCK_HEIGHT = 24

interface PlacedSegment {
  startMinute: number
  endMinute: number
  lane: number
  lanes: number
}

export const timedBlockStyle = (segment: PlacedSegment): CSSProperties => {
  const width = 100 / segment.lanes
  return {
    top: (segment.startMinute / 60) * HOUR_HEIGHT,
    height: Math.max(
      ((segment.endMinute - segment.startMinute) / 60) * HOUR_HEIGHT,
      MIN_BLOCK_HEIGHT,
    ),
    left: `${segment.lane * width}%`,
    width: `calc(${width}% - 2px)`,
  }
}
