import { useState, type ReactNode } from "react"
import type { Editor } from "@tiptap/core"
import { useEditorState } from "@tiptap/react"
import {
  BoldIcon,
  CodeIcon,
  EllipsisIcon,
  HighlighterIcon,
  ItalicIcon,
  LinkIcon,
  RemoveFormattingIcon,
  StrikethroughIcon,
  UnderlineIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { BlockStyleMenu } from "./block-style-menu"
import { LinkDialog } from "./link-dialog"
import { ListMenu } from "./list-menu"

export function BubbleToolbar({ editor }: { editor: Editor }) {
  const [linkOpen, setLinkOpen] = useState(false)
  const state = useEditorState({
    editor,
    selector: ({ editor }) => ({
      bold: editor.isActive("bold"),
      italic: editor.isActive("italic"),
      code: editor.isActive("code"),
      highlight: editor.isActive("highlight"),
      link: editor.isActive("link"),
      underline: editor.isActive("underline"),
      strike: editor.isActive("strike"),
    }),
  })

  return (
    <>
      <TooltipProvider>
        <div
          role="toolbar"
          aria-label="Text formatting"
          data-slot="markdown-editor-toolbar"
          className="flex items-center gap-0.5 rounded-full border bg-popover p-1 text-popover-foreground shadow-lg"
        >
          <BlockStyleMenu editor={editor} />
          <ListMenu editor={editor} />
          <ToolbarDivider />
          <ToolbarToggle
            label="Bold"
            active={state.bold}
            onClick={() => editor.chain().focus().toggleBold().run()}
          >
            <BoldIcon />
          </ToolbarToggle>
          <ToolbarToggle
            label="Italic"
            active={state.italic}
            onClick={() => editor.chain().focus().toggleItalic().run()}
          >
            <ItalicIcon />
          </ToolbarToggle>
          <ToolbarToggle
            label="Inline code"
            active={state.code}
            onClick={() => editor.chain().focus().toggleCode().run()}
          >
            <CodeIcon />
          </ToolbarToggle>
          <ToolbarToggle
            label="Highlight"
            active={state.highlight}
            onClick={() => editor.chain().focus().toggleHighlight().run()}
          >
            <HighlighterIcon />
          </ToolbarToggle>
          <ToolbarToggle
            label="Link"
            active={state.link}
            onClick={() => setLinkOpen(true)}
          >
            <LinkIcon />
          </ToolbarToggle>
          <DropdownMenu>
            <Tooltip>
              <TooltipTrigger
                render={
                  <DropdownMenuTrigger
                    render={
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label="More formatting"
                        className="rounded-full text-muted-foreground"
                        onMouseDown={(event) => event.preventDefault()}
                      />
                    }
                  >
                    <EllipsisIcon />
                  </DropdownMenuTrigger>
                }
              />
              <TooltipContent>More formatting</TooltipContent>
            </Tooltip>
            <DropdownMenuContent align="end" className="w-44">
              <DropdownMenuItem
                data-active={state.underline}
                className="data-[active=true]:bg-accent"
                onClick={() => editor.chain().focus().toggleUnderline().run()}
              >
                <UnderlineIcon />
                Underline
              </DropdownMenuItem>
              <DropdownMenuItem
                data-active={state.strike}
                className="data-[active=true]:bg-accent"
                onClick={() => editor.chain().focus().toggleStrike().run()}
              >
                <StrikethroughIcon />
                Strikethrough
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() =>
                  editor.chain().focus().unsetAllMarks().clearNodes().run()
                }
              >
                <RemoveFormattingIcon />
                Clear formatting
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </TooltipProvider>
      {linkOpen ? (
        <LinkDialog open editor={editor} onOpenChange={setLinkOpen} />
      ) : null}
    </>
  )
}

function ToolbarDivider() {
  return (
    <span
      aria-hidden="true"
      className="mx-0.5 h-4 w-px shrink-0 bg-border"
    />
  )
}

function ToolbarToggle({
  label,
  active,
  onClick,
  children,
}: {
  label: string
  active: boolean
  onClick: () => void
  children: ReactNode
}) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={label}
            aria-pressed={active}
            data-active={active}
            className="rounded-full text-muted-foreground data-[active=true]:bg-muted data-[active=true]:text-foreground"
            onMouseDown={(event) => event.preventDefault()}
            onClick={onClick}
          />
        }
      >
        {children}
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}
