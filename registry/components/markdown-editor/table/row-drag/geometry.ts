const handleSize = 24
const handleOffset = 14
const hoverOuter = 20
const hoverInner = 12
const touchWidth = 24

export type EdgeMode = "hover" | "handle" | "touch"

export type RowHit = {
  tableIndex: number
  rowIndex: number
  row: HTMLTableRowElement
  table: HTMLTableElement
  rowRect: DOMRect
  visibleLeft: number
  visibleRight: number
}

export type RowOutline = {
  left: number
  top: number
  width: number
  height: number
}

export type RowHandleState = {
  left: number
  top: number
  dragging: boolean
  outline: RowOutline | null
}

export function isHeaderRow(row: HTMLTableRowElement | undefined) {
  return row?.cells[0]?.tagName === "TH"
}

function rowMetrics(row: HTMLTableRowElement) {
  const rowRect = row.getBoundingClientRect()
  const wrapper = row.closest(".tableWrapper")
  if (!(wrapper instanceof HTMLElement)) {
    return {
      rowRect,
      visibleLeft: rowRect.left,
      visibleRight: rowRect.right,
    }
  }
  const wrapperRect = wrapper.getBoundingClientRect()
  const visibleLeft = Math.max(rowRect.left, wrapperRect.left)
  const visibleRight = Math.min(rowRect.right, wrapperRect.right)
  if (visibleRight <= visibleLeft) {
    return null
  }
  return { rowRect, visibleLeft, visibleRight }
}

export function findRowNearEdge(
  root: HTMLElement,
  clientX: number,
  clientY: number,
  mode: EdgeMode,
): RowHit | null {
  const tables = root.querySelectorAll("table")
  for (let tableIndex = 0; tableIndex < tables.length; tableIndex += 1) {
    const table = tables[tableIndex]
    const rows = Array.from(table.rows)
    const minRow = isHeaderRow(rows[0]) ? 1 : 0
    for (let rowIndex = minRow; rowIndex < rows.length; rowIndex += 1) {
      const row = rows[rowIndex]
      const metrics = rowMetrics(row)
      if (!metrics) {
        continue
      }
      const { rowRect, visibleLeft } = metrics
      if (clientY < rowRect.top || clientY > rowRect.bottom) {
        continue
      }
      const offsetX = clientX - visibleLeft
      const inRange =
        mode === "touch"
          ? offsetX >= -4 && offsetX <= touchWidth
          : mode === "handle"
            ? offsetX >= -handleSize && offsetX <= hoverInner
            : offsetX >= -hoverOuter && offsetX <= hoverInner
      if (inRange) {
        return {
          tableIndex,
          rowIndex,
          row,
          table,
          ...metrics,
        }
      }
    }
  }
  return null
}

export function rowHitAt(
  root: HTMLElement,
  tableIndex: number,
  rowIndex: number,
): RowHit | null {
  const table = root.querySelectorAll("table")[tableIndex]
  if (!table) {
    return null
  }
  const row = table.rows[rowIndex]
  if (!row) {
    return null
  }
  const metrics = rowMetrics(row)
  if (!metrics) {
    return null
  }
  return {
    tableIndex,
    rowIndex,
    row,
    table,
    ...metrics,
  }
}

function outlineFor(wrapperRect: DOMRect, hit: RowHit): RowOutline {
  return {
    left: hit.visibleLeft - wrapperRect.left,
    top: hit.rowRect.top - wrapperRect.top,
    width: hit.visibleRight - hit.visibleLeft,
    height: hit.rowRect.height,
  }
}

export function handleStateFor(
  wrapperRect: DOMRect,
  hit: RowHit,
  dragging: boolean,
): RowHandleState {
  return {
    left: hit.visibleLeft - wrapperRect.left - handleOffset,
    top:
      hit.rowRect.top -
      wrapperRect.top +
      (hit.rowRect.height - handleSize) / 2,
    dragging,
    outline: dragging ? outlineFor(wrapperRect, hit) : null,
  }
}

function sameNumber(a: number, b: number) {
  return Math.abs(a - b) < 0.5
}

function sameOutline(a: RowOutline | null, b: RowOutline | null) {
  if (a === b) {
    return true
  }
  if (!a || !b) {
    return false
  }
  return (
    sameNumber(a.left, b.left) &&
    sameNumber(a.top, b.top) &&
    sameNumber(a.width, b.width) &&
    sameNumber(a.height, b.height)
  )
}

export function sameHandleState(
  left: RowHandleState | null,
  right: RowHandleState | null,
) {
  if (left === right) {
    return true
  }
  if (!left || !right) {
    return false
  }
  return (
    left.dragging === right.dragging &&
    sameNumber(left.left, right.left) &&
    sameNumber(left.top, right.top) &&
    sameOutline(left.outline, right.outline)
  )
}

export function capturePointer(element: HTMLElement, pointerId: number) {
  try {
    element.setPointerCapture(pointerId)
    return true
  } catch {
    return false
  }
}

export function releasePointer(element: HTMLElement, pointerId: number) {
  if (element.hasPointerCapture(pointerId)) {
    element.releasePointerCapture(pointerId)
  }
}

export function isHandleTarget(target: EventTarget | null) {
  return (
    target instanceof Element &&
    target.closest('[data-slot="table-row-drag-handle"]') !== null
  )
}
