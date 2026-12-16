import { Maximize2Icon, Minimize2Icon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { DialogClose } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

type IssueDraftFieldsProps = {
  title: string
  description: string
  expanded: boolean
  onTitleChange: (value: string) => void
  onDescriptionChange: (value: string) => void
  onToggleExpanded: () => void
}

export function IssueDraftFields({
  title,
  description,
  expanded,
  onTitleChange,
  onDescriptionChange,
  onToggleExpanded,
}: IssueDraftFieldsProps) {
  return (
    <div className="flex flex-col gap-1 px-5 pt-5 pb-3">
      <div className="flex items-start gap-2">
        <Input
          name="title"
          aria-label="Issue title"
          placeholder="Issue title"
          autoComplete="off"
          value={title}
          onChange={(event) => onTitleChange(event.target.value)}
          className="h-9 border-0 bg-transparent px-0 font-medium shadow-none focus-visible:ring-0 dark:bg-transparent"
        />
        <div className="flex shrink-0 items-center gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={expanded ? "Collapse editor" : "Expand editor"}
            onClick={onToggleExpanded}
          >
            {expanded ? <Minimize2Icon /> : <Maximize2Icon />}
          </Button>
          <DialogClose
            render={
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label="Close"
              />
            }
          >
            <XIcon />
          </DialogClose>
        </div>
      </div>
      <Textarea
        name="description"
        aria-label="Issue description"
        placeholder="Add description..."
        value={description}
        onChange={(event) => onDescriptionChange(event.target.value)}
        className={`border-0 bg-transparent px-0 shadow-none focus-visible:ring-0 dark:bg-transparent ${expanded ? "min-h-64" : "min-h-28"}`}
      />
    </div>
  )
}
