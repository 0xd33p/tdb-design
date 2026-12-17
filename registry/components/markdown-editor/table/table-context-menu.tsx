import type { Editor } from "@tiptap/core"
import { useEditorState } from "@tiptap/react"
import {
  ArrowDownIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  BoldIcon,
  CodeIcon,
  Columns2PlusLeftIcon,
  Columns2PlusRightIcon,
  CopyIcon,
  HighlighterIcon,
  ItalicIcon,
  MousePointer2Icon,
  MoveIcon,
  RemoveFormattingIcon,
  Rows2PlusBottomIcon,
  Rows2PlusTopIcon,
  StrikethroughIcon,
  TableColumnsSplitIcon,
  TableRowsSplitIcon,
  Trash2Icon,
  TypeIcon,
  UnderlineIcon,
} from "lucide-react"

import {
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
} from "@/components/ui/context-menu"
import {
  copyTable,
  getTableCapabilities,
  moveColumn,
  moveRow,
  selectTable,
} from "./table-actions"

export function TableContextMenu({ editor }: { editor: Editor }) {
  const capabilities = useEditorState({
    editor,
    selector: ({ editor }) => getTableCapabilities(editor),
  })
  const hasTable = capabilities !== null

  return (
    <ContextMenuContent className="w-52">
      <ContextMenuGroup>
        <ContextMenuItem
          disabled={!hasTable}
          onClick={() => editor.chain().focus().addRowBefore().run()}
        >
          <Rows2PlusTopIcon />
          Insert row above
        </ContextMenuItem>
        <ContextMenuItem
          disabled={!hasTable}
          onClick={() => editor.chain().focus().addRowAfter().run()}
        >
          <Rows2PlusBottomIcon />
          Insert row below
        </ContextMenuItem>
        <ContextMenuItem
          disabled={!hasTable}
          onClick={() => editor.chain().focus().addColumnBefore().run()}
        >
          <Columns2PlusLeftIcon />
          Insert column before
        </ContextMenuItem>
        <ContextMenuItem
          disabled={!hasTable}
          onClick={() => editor.chain().focus().addColumnAfter().run()}
        >
          <Columns2PlusRightIcon />
          Insert column after
        </ContextMenuItem>
      </ContextMenuGroup>
      <ContextMenuSeparator />
      <ContextMenuSub disabled={!hasTable}>
        <ContextMenuSubTrigger>
          <MoveIcon />
          Move
        </ContextMenuSubTrigger>
        <ContextMenuSubContent className="w-44">
          <ContextMenuItem
            disabled={!capabilities?.canMoveRowUp}
            onClick={() => moveRow(editor, "up")}
          >
            <ArrowUpIcon />
            Move row up
          </ContextMenuItem>
          <ContextMenuItem
            disabled={!capabilities?.canMoveRowDown}
            onClick={() => moveRow(editor, "down")}
          >
            <ArrowDownIcon />
            Move row down
          </ContextMenuItem>
          <ContextMenuItem
            disabled={!capabilities?.canMoveColumnLeft}
            onClick={() => moveColumn(editor, "left")}
          >
            <ArrowLeftIcon />
            Move column left
          </ContextMenuItem>
          <ContextMenuItem
            disabled={!capabilities?.canMoveColumnRight}
            onClick={() => moveColumn(editor, "right")}
          >
            <ArrowRightIcon />
            Move column right
          </ContextMenuItem>
        </ContextMenuSubContent>
      </ContextMenuSub>
      <ContextMenuSub disabled={!hasTable}>
        <ContextMenuSubTrigger>
          <TypeIcon />
          Format
        </ContextMenuSubTrigger>
        <ContextMenuSubContent className="w-44">
          <ContextMenuItem
            onClick={() => editor.chain().focus().toggleBold().run()}
          >
            <BoldIcon />
            Bold
          </ContextMenuItem>
          <ContextMenuItem
            onClick={() => editor.chain().focus().toggleItalic().run()}
          >
            <ItalicIcon />
            Italic
          </ContextMenuItem>
          <ContextMenuItem
            onClick={() => editor.chain().focus().toggleUnderline().run()}
          >
            <UnderlineIcon />
            Underline
          </ContextMenuItem>
          <ContextMenuItem
            onClick={() => editor.chain().focus().toggleStrike().run()}
          >
            <StrikethroughIcon />
            Strikethrough
          </ContextMenuItem>
          <ContextMenuItem
            onClick={() => editor.chain().focus().toggleCode().run()}
          >
            <CodeIcon />
            Inline code
          </ContextMenuItem>
          <ContextMenuItem
            onClick={() => editor.chain().focus().toggleHighlight().run()}
          >
            <HighlighterIcon />
            Highlight
          </ContextMenuItem>
          <ContextMenuItem
            onClick={() =>
              editor.chain().focus().unsetAllMarks().clearNodes().run()
            }
          >
            <RemoveFormattingIcon />
            Clear formatting
          </ContextMenuItem>
        </ContextMenuSubContent>
      </ContextMenuSub>
      <ContextMenuSeparator />
      <ContextMenuItem disabled={!hasTable} onClick={() => copyTable(editor)}>
        <CopyIcon />
        Copy table
      </ContextMenuItem>
      <ContextMenuItem
        disabled={!hasTable}
        onClick={() => selectTable(editor)}
      >
        <MousePointer2Icon />
        Select table
      </ContextMenuItem>
      <ContextMenuSeparator />
      <ContextMenuItem
        disabled={!hasTable}
        onClick={() => editor.chain().focus().deleteRow().run()}
      >
        <TableRowsSplitIcon />
        Delete row
      </ContextMenuItem>
      <ContextMenuItem
        disabled={!hasTable}
        onClick={() => editor.chain().focus().deleteColumn().run()}
      >
        <TableColumnsSplitIcon />
        Delete column
      </ContextMenuItem>
      <ContextMenuSeparator />
      <ContextMenuItem
        disabled={!hasTable}
        onClick={() => editor.chain().focus().deleteTable().run()}
      >
        <Trash2Icon />
        Remove table
      </ContextMenuItem>
    </ContextMenuContent>
  )
}
