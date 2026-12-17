import type { Editor } from "@tiptap/core"
import { NodeSelection, TextSelection, type Command } from "@tiptap/pm/state"
import {
  CellSelection,
  findTable,
  moveTableColumn,
  moveTableRow,
  selectedRect,
} from "@tiptap/pm/tables"

export type TableCapabilities = {
  canMoveRowUp: boolean
  canMoveRowDown: boolean
  canMoveColumnLeft: boolean
  canMoveColumnRight: boolean
}

export function prepareTableSelection(
  editor: Editor,
  left: number,
  top: number,
) {
  const pos = editor.view.posAtCoords({ left, top })?.pos
  if (pos == null) {
    return
  }
  const { selection } = editor.state
  const inCellSelection =
    selection instanceof CellSelection &&
    cellSelectionContains(selection, pos)
  const inTextSelection =
    selection instanceof TextSelection &&
    !selection.empty &&
    pos >= selection.from &&
    pos <= selection.to
  if (inCellSelection || inTextSelection) {
    return
  }
  const nextSelection = TextSelection.near(editor.state.doc.resolve(pos))
  editor.view.dispatch(editor.state.tr.setSelection(nextSelection))
}

export function getTableCapabilities(
  editor: Editor,
): TableCapabilities | null {
  const { selection } = editor.state
  if (
    !(selection instanceof TextSelection) &&
    !(selection instanceof CellSelection)
  ) {
    return null
  }
  if (!editor.isActive("table")) {
    return null
  }
  const rect = selectedRect(editor.state)
  const minRow = tableHasHeaderRow(rect) ? 1 : 0
  return {
    canMoveRowUp: rect.top > minRow,
    canMoveRowDown: rect.bottom < rect.map.height && rect.top >= minRow,
    canMoveColumnLeft: rect.left > 0,
    canMoveColumnRight: rect.right < rect.map.width,
  }
}

export function moveRow(editor: Editor, direction: "up" | "down") {
  const rect = currentTableRect(editor)
  if (!rect) {
    return
  }
  const minRow = tableHasHeaderRow(rect) ? 1 : 0
  if (direction === "up") {
    if (rect.top <= minRow) {
      return
    }
    runTableCommand(
      editor,
      moveTableRow({ from: rect.top, to: rect.top - 1 }),
    )
    return
  }
  if (rect.top < minRow || rect.bottom >= rect.map.height) {
    return
  }
  const from = rect.bottom - 1
  runTableCommand(editor, moveTableRow({ from, to: from + 1 }))
}

export function moveRowTo(
  editor: Editor,
  tableIndex: number,
  from: number,
  to: number,
) {
  if (from === to) {
    return false
  }
  let tableIndexAt = 0
  let tablePos = -1
  editor.state.doc.descendants((node, pos) => {
    if (node.type.name !== "table") {
      return
    }
    if (tableIndexAt === tableIndex) {
      tablePos = pos
      return false
    }
    tableIndexAt += 1
  })
  if (tablePos < 0) {
    return false
  }
  const insidePos = tablePos + 4
  const insideState = editor.state.apply(
    editor.state.tr.setSelection(
      TextSelection.near(editor.state.doc.resolve(insidePos)),
    ),
  )
  let moved = false
  const applied = moveTableRow({
    from,
    to,
    select: false,
    pos: insidePos,
  })(insideState, (transaction) => {
    transaction.setSelection(
      editor.state.selection.map(transaction.doc, transaction.mapping),
    )
    editor.view.dispatch(transaction)
    moved = true
  })
  return applied && moved
}

export function moveColumn(editor: Editor, direction: "left" | "right") {
  const rect = currentTableRect(editor)
  if (!rect) {
    return
  }
  const from = direction === "left" ? rect.left : rect.right - 1
  const to = direction === "left" ? from - 1 : from + 1
  if (to < 0 || to >= rect.map.width) {
    return
  }
  runTableCommand(editor, moveTableColumn({ from, to }))
}

export function copyTable(editor: Editor) {
  const table = currentTable(editor)
  if (!table) {
    return
  }
  const markdown = editor.markdown?.serialize({
    type: "doc",
    content: [table.node.toJSON()],
  })
  if (!markdown) {
    return
  }
  navigator.clipboard?.writeText(markdown.trim()).catch(() => {})
}

export function selectTable(editor: Editor) {
  const table = currentTable(editor)
  if (!table) {
    return
  }
  const { state, view } = editor
  view.dispatch(state.tr.setSelection(NodeSelection.create(state.doc, table.pos)))
  view.focus()
}

function currentTable(editor: Editor) {
  const { selection } = editor.state
  if (
    selection instanceof NodeSelection &&
    selection.node.type.name === "table"
  ) {
    return { node: selection.node, pos: selection.from }
  }
  return findTable(selection.$from)
}

function currentTableRect(editor: Editor) {
  const { selection } = editor.state
  if (
    !(selection instanceof TextSelection) &&
    !(selection instanceof CellSelection)
  ) {
    return null
  }
  if (!editor.isActive("table")) {
    return null
  }
  return selectedRect(editor.state)
}

function runTableCommand(editor: Editor, command: Command) {
  const applied = command(editor.state, (transaction) =>
    editor.view.dispatch(transaction),
  )
  if (applied) {
    editor.commands.focus()
  }
}

function cellSelectionContains(selection: CellSelection, pos: number) {
  let inside = false
  selection.forEachCell((cell, cellPos) => {
    if (pos >= cellPos && pos < cellPos + cell.nodeSize) {
      inside = true
    }
  })
  return inside
}

function tableHasHeaderRow(rect: ReturnType<typeof selectedRect>) {
  return rect.table.firstChild?.firstChild?.type.name === "tableHeader"
}
