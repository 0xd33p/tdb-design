import { GripVerticalIcon } from "lucide-react"

import type { RowHandleState } from "./geometry"

export function RowDragOverlay({
  handle,
}: {
  handle: RowHandleState | null
}) {
  if (!handle) {
    return null
  }
  return (
    <>
      {handle.outline ? (
        <div
          data-slot="table-row-drag-outline"
          aria-hidden="true"
          className="markdown-editor-row-drag-outline"
          style={{
            left: handle.outline.left,
            top: handle.outline.top,
            width: handle.outline.width,
            height: handle.outline.height,
          }}
        />
      ) : null}
      <button
        type="button"
        data-slot="table-row-drag-handle"
        data-dragging={handle.dragging ? "true" : undefined}
        aria-label="Drag row to reorder"
        className="markdown-editor-row-drag-handle"
        style={{ left: handle.left, top: handle.top }}
        onMouseDown={(event) => event.preventDefault()}
        onDragStart={(event) => event.preventDefault()}
      >
        <GripVerticalIcon aria-hidden="true" />
      </button>
    </>
  )
}
