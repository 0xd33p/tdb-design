import {
  useCallback,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react"
import type { Editor } from "@tiptap/core"

import { moveRowTo } from "../table-actions"
import {
  capturePointer,
  findRowNearEdge,
  handleStateFor,
  isHandleTarget,
  isHeaderRow,
  releasePointer,
  rowHitAt,
  sameHandleState,
  type RowHandleState,
} from "./geometry"
import { RowDragOverlay } from "./overlay"

type DragSession = {
  pointerId: number
  pointerType: string
  tableIndex: number
  currentIndex: number
}

export function useTableRowDrag(editor: Editor, enabled: boolean) {
  const [handle, setHandle] = useState<RowHandleState | null>(null)
  const sessionRef = useRef<DragSession | null>(null)

  function updateHandle(next: RowHandleState | null) {
    setHandle((current) =>
      sameHandleState(current, next) ? current : next,
    )
  }

  const wrapperRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (!node || !enabled) {
        return
      }
      const root = node
      function handleTouchStart(event: TouchEvent) {
        if (event.touches.length !== 1) {
          return
        }
        const touch = event.touches[0]
        if (findRowNearEdge(root, touch.clientX, touch.clientY, "touch")) {
          event.preventDefault()
        }
      }
      root.addEventListener("touchstart", handleTouchStart, {
        passive: false,
      })
      return () => {
        root.removeEventListener("touchstart", handleTouchStart)
      }
    },
    [enabled],
  )

  function updateDrag(
    root: HTMLElement,
    session: DragSession,
    clientY: number,
  ) {
    const table = root.querySelectorAll("table")[session.tableIndex]
    if (!table) {
      return
    }
    const rows = Array.from(table.rows)
    const minRow = isHeaderRow(rows[0]) ? 1 : 0
    let count = 0
    for (let index = minRow; index < rows.length; index += 1) {
      if (index === session.currentIndex) {
        continue
      }
      const rect = rows[index].getBoundingClientRect()
      if (rect.top + rect.height / 2 < clientY) {
        count += 1
      }
    }
    const targetIndex = minRow + count
    if (
      targetIndex !== session.currentIndex &&
      moveRowTo(
        editor,
        session.tableIndex,
        session.currentIndex,
        targetIndex,
      )
    ) {
      session.currentIndex = targetIndex
    }
    const hit = rowHitAt(root, session.tableIndex, session.currentIndex)
    if (hit) {
      updateHandle(
        handleStateFor(root.getBoundingClientRect(), hit, true),
      )
    }
  }

  function handlePointerDown(
    event: ReactPointerEvent<HTMLDivElement>,
  ) {
    if (!enabled) {
      return
    }
    const isTouch = event.pointerType === "touch"
    if (!isTouch && !isHandleTarget(event.target)) {
      return
    }
    if (event.pointerType === "mouse" && event.button !== 0) {
      return
    }
    const root = event.currentTarget
    const hit = findRowNearEdge(
      root,
      event.clientX,
      event.clientY,
      isTouch ? "touch" : "handle",
    )
    if (!hit) {
      return
    }
    event.preventDefault()
    event.stopPropagation()
    capturePointer(root, event.pointerId)
    sessionRef.current = {
      pointerId: event.pointerId,
      pointerType: event.pointerType,
      tableIndex: hit.tableIndex,
      currentIndex: hit.rowIndex,
    }
    updateHandle(handleStateFor(root.getBoundingClientRect(), hit, true))
  }

  function handlePointerMove(
    event: ReactPointerEvent<HTMLDivElement>,
  ) {
    if (!enabled) {
      return
    }
    const root = event.currentTarget
    const session = sessionRef.current
    if (session) {
      if (session.pointerId !== event.pointerId) {
        return
      }
      event.preventDefault()
      updateDrag(root, session, event.clientY)
      return
    }
    if (event.pointerType === "touch" || isHandleTarget(event.target)) {
      return
    }
    const hit = findRowNearEdge(
      root,
      event.clientX,
      event.clientY,
      "hover",
    )
    if (!hit) {
      updateHandle(null)
      return
    }
    updateHandle(handleStateFor(root.getBoundingClientRect(), hit, false))
  }

  function finishDrag(
    event: ReactPointerEvent<HTMLDivElement>,
    cancelled: boolean,
  ) {
    const session = sessionRef.current
    if (!session || session.pointerId !== event.pointerId) {
      return
    }
    sessionRef.current = null
    const root = event.currentTarget
    releasePointer(root, event.pointerId)
    if (cancelled || session.pointerType === "touch") {
      updateHandle(null)
      return
    }
    const hit = findRowNearEdge(
      root,
      event.clientX,
      event.clientY,
      "hover",
    )
    updateHandle(
      hit
        ? handleStateFor(root.getBoundingClientRect(), hit, false)
        : null,
    )
  }

  function handlePointerLeave() {
    if (!sessionRef.current) {
      updateHandle(null)
    }
  }

  function handleLostPointerCapture(
    event: ReactPointerEvent<HTMLDivElement>,
  ) {
    if (sessionRef.current?.pointerId !== event.pointerId) {
      return
    }
    sessionRef.current = null
    updateHandle(null)
  }

  return {
    wrapperRef,
    overlay: enabled ? <RowDragOverlay handle={handle} /> : null,
    handlers: {
      onPointerDownCapture: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: (event: ReactPointerEvent<HTMLDivElement>) =>
        finishDrag(event, false),
      onPointerCancel: (event: ReactPointerEvent<HTMLDivElement>) =>
        finishDrag(event, true),
      onPointerLeave: handlePointerLeave,
      onLostPointerCapture: handleLostPointerCapture,
    },
  }
}
