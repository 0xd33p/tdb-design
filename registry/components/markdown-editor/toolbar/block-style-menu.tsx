import type { Editor } from "@tiptap/core"
import { ChevronDownIcon } from "lucide-react"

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
  TooltipTrigger,
} from "@/components/ui/tooltip"

type BlockStyle = "paragraph" | "h1" | "h2" | "h3"

const blockStyles: {
  value: BlockStyle
  label: string
  short: string
  level?: 1 | 2 | 3
}[] = [
  { value: "paragraph", label: "Text", short: "Aa" },
  { value: "h1", label: "Heading 1", short: "H1", level: 1 },
  { value: "h2", label: "Heading 2", short: "H2", level: 2 },
  { value: "h3", label: "Heading 3", short: "H3", level: 3 },
]

export function BlockStyleMenu({ editor }: { editor: Editor }) {
  const active = activeBlockStyle(editor)

  function applyStyle(style: BlockStyle) {
    if (style === "paragraph") {
      editor.chain().focus().setParagraph().run()
      return
    }
    const level = blockStyles.find((item) => item.value === style)?.level
    if (level) {
      editor.chain().focus().setHeading({ level }).run()
    }
  }

  const activeItem = blockStyles.find((item) => item.value === active)

  return (
    <DropdownMenu>
      <Tooltip>
        <TooltipTrigger
          render={
            <DropdownMenuTrigger
              render={
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  aria-label="Text style"
                  className="h-8 gap-1 rounded-full px-2 font-medium text-muted-foreground"
                  onMouseDown={(event) => event.preventDefault()}
                />
              }
            >
              <span className="text-xs">{activeItem?.short ?? "Aa"}</span>
              <ChevronDownIcon className="size-3" />
            </DropdownMenuTrigger>
          }
        />
        <TooltipContent>Text style</TooltipContent>
      </Tooltip>
      <DropdownMenuContent align="start" className="w-36">
        {blockStyles.map((style) => (
          <DropdownMenuItem
            key={style.value}
            data-active={style.value === active}
            className="data-[active=true]:bg-accent"
            onClick={() => applyStyle(style.value)}
          >
            <span className="w-4 text-[0.625rem] text-muted-foreground">
              {style.short}
            </span>
            {style.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function activeBlockStyle(editor: Editor): BlockStyle {
  if (editor.isActive("heading", { level: 1 })) {
    return "h1"
  }
  if (editor.isActive("heading", { level: 2 })) {
    return "h2"
  }
  if (editor.isActive("heading", { level: 3 })) {
    return "h3"
  }
  return "paragraph"
}
