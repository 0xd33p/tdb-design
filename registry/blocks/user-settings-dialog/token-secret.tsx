import { Copy } from "lucide-react"

import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import type { UserSettingsDialogLabels } from "./types"

export type TokenSecretProps = {
  token: string
  labels: UserSettingsDialogLabels
  onCopied?: () => void
}

export function TokenSecret({ token, labels, onCopied }: TokenSecretProps) {
  async function writeClipboard(value: string) {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(value)
        return true
      }
    } catch {
      return copyFallback(value)
    }
    return copyFallback(value)
  }

  function copyFallback(value: string) {
    const textarea = document.createElement("textarea")
    textarea.value = value
    textarea.setAttribute("readonly", "")
    textarea.className = "fixed top-0 left-0 opacity-0"
    document.body.appendChild(textarea)
    textarea.select()
    try {
      return document.execCommand("copy")
    } catch {
      return false
    } finally {
      textarea.remove()
    }
  }

  async function copy() {
    await writeClipboard(token)
    onCopied?.()
  }

  return (
    <div className="flex max-w-2xl flex-col gap-2">
      <Alert>
        <AlertDescription>{labels.tokens.created}</AlertDescription>
      </Alert>
      <InputGroup className="h-8">
        <InputGroupInput
          readOnly
          className="h-8"
          value={token}
          data-testid="api-token-secret"
          aria-label={labels.tokens.token}
        />
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            variant="secondary"
            onClick={() => void copy()}
          >
            <Copy />
            {labels.tokens.copy}
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}
