import type { Editor } from "@tiptap/core"
import {
  ChevronDownIcon,
  ListChecksIcon,
  ListIcon,
  ListOrderedIcon,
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
  TooltipTrigger,
} from "@/components/ui/tooltip"

type ListStyle = "bullet" | "ordered" | "task"

export function ListMenu({ editor }: { editor: Editor }) {
  const active = activeListStyle(editor)

  function toggleList(style: ListStyle) {
    if (style === "bullet") {
      editor.chain().focus().toggleBulletList().run()
      return
    }
    if (style === "ordered") {
      editor.chain().focus().toggleOrderedList().run()
      return
    }
    editor.chain().focus().toggleTaskList().run()
  }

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
                  aria-label="List style"
                  data-active={active !== null}
                  className="h-8 gap-0.5 rounded-full px-1.5 text-muted-foreground data-[active=true]:bg-muted data-[active=true]:text-foreground"
                  onMouseDown={(event) => event.preventDefault()}
                />
              }
            >
              <ListIcon className="size-4" />
              <ChevronDownIcon className="size-3" />
            </DropdownMenuTrigger>
          }
        />
        <TooltipContent>List style</TooltipContent>
      </Tooltip>
      <DropdownMenuContent align="start" className="w-40">
        <DropdownMenuItem
          data-active={active === "bullet"}
          className="data-[active=true]:bg-accent"
          onClick={() => toggleList("bullet")}
        >
          <ListIcon />
          Bulleted list
        </DropdownMenuItem>
        <DropdownMenuItem
          data-active={active === "ordered"}
          className="data-[active=true]:bg-accent"
          onClick={() => toggleList("ordered")}
        >
          <ListOrderedIcon />
          Numbered list
        </DropdownMenuItem>
        <DropdownMenuItem
          data-active={active === "task"}
          className="data-[active=true]:bg-accent"
          onClick={() => toggleList("task")}
        >
          <ListChecksIcon />
          Checklist
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function activeListStyle(editor: Editor): ListStyle | null {
  if (editor.isActive("bulletList")) {
    return "bullet"
  }
  if (editor.isActive("orderedList")) {
    return "ordered"
  }
  if (editor.isActive("taskList")) {
    return "task"
  }
  return null
}
