import {
  CodeBlockActions,
  CodeBlockCopyButton,
} from "@/components/ui/code-block"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { CodeXmlIcon, EyeIcon, Trash2Icon } from "lucide-react"

type CodeBlockToolbarProps = {
  code: string
  isMermaid: boolean
  previewing: boolean
  canDelete: boolean
  onTogglePreview: () => void
  onDelete: () => void
}

export function CodeBlockToolbar({
  code,
  isMermaid,
  previewing,
  canDelete,
  onTogglePreview,
  onDelete,
}: CodeBlockToolbarProps) {
  return (
    <TooltipProvider>
      <CodeBlockActions contentEditable={false}>
        <CodeBlockCopyButton value={code} />
        {isMermaid ? (
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  aria-label={previewing ? "Show code" : "View diagram"}
                  aria-pressed={previewing}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={onTogglePreview}
                />
              }
            >
              {previewing ? <CodeXmlIcon /> : <EyeIcon />}
            </TooltipTrigger>
            <TooltipContent>
              {previewing ? "Show code" : "View diagram"}
            </TooltipContent>
          </Tooltip>
        ) : null}
        {canDelete ? (
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  aria-label="Delete code block"
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={onDelete}
                />
              }
            >
              <Trash2Icon />
            </TooltipTrigger>
            <TooltipContent>Delete code block</TooltipContent>
          </Tooltip>
        ) : null}
      </CodeBlockActions>
    </TooltipProvider>
  )
}
