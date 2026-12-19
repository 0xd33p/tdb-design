import { useState } from "react"

import { Button } from "@/components/ui/button"
import { FieldError } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"
import { SettingsRow } from "./settings-row"
import type { SettingsTokenDraft, UserSettingsDialogLabels } from "./types"

const EXPIRY_CHOICES = ["30", "90", "365", "never"] as const

type ExpiryChoice = (typeof EXPIRY_CHOICES)[number]

const toDays = (choice: ExpiryChoice): 30 | 90 | 365 | null =>
  choice === "never" ? null : (Number(choice) as 30 | 90 | 365)

export type TokenFormProps = {
  labels: UserSettingsDialogLabels
  onCreate: (draft: SettingsTokenDraft) => Promise<void> | void
}

export function TokenForm({ labels, onCreate }: TokenFormProps) {
  const [name, setName] = useState("")
  const [expiry, setExpiry] = useState<ExpiryChoice>("90")
  const [nameError, setNameError] = useState<string | null>(null)
  const [creating, setCreating] = useState(false)

  async function submit() {
    const trimmed = name.trim()
    if (!trimmed) {
      setNameError(labels.tokens.nameRequired)
      return
    }
    setCreating(true)
    try {
      await onCreate({ name: trimmed, expiresInDays: toDays(expiry) })
      setName("")
      setExpiry("90")
      setNameError(null)
    } catch {
      return
    } finally {
      setCreating(false)
    }
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        void submit()
      }}
      className="flex flex-col divide-y divide-border"
    >
      <SettingsRow label={labels.tokens.name} htmlFor="api-token-name">
        <div className="flex flex-col gap-2">
          <Input
            id="api-token-name"
            className="h-8"
            data-testid="api-token-name"
            aria-invalid={nameError !== null}
            value={name}
            onChange={(event) => {
              setName(event.target.value)
              if (nameError) setNameError(null)
            }}
          />
          {nameError ? <FieldError errors={[{ message: nameError }]} /> : null}
        </div>
      </SettingsRow>
      <SettingsRow
        label={labels.tokens.expiry}
        htmlFor="api-token-expiry"
        inlineOnMobile
      >
        <Select
          value={expiry}
          onValueChange={(value) => setExpiry(value as ExpiryChoice)}
          items={EXPIRY_CHOICES.map((choice) => ({
            value: choice,
            label: labels.tokens.expiryOptions[choice],
          }))}
        >
          <SelectTrigger
            id="api-token-expiry"
            size="sm"
            className="ml-auto"
            data-testid="api-token-expiry"
            aria-label={labels.tokens.expiry}
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {EXPIRY_CHOICES.map((choice) => (
              <SelectItem key={choice} value={choice}>
                {labels.tokens.expiryOptions[choice]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </SettingsRow>
      <div className="flex justify-end py-5">
        <Button
          type="submit"
          size="sm"
          disabled={creating}
          data-testid="api-token-create"
        >
          {creating ? <Spinner /> : null}
          {labels.tokens.create}
        </Button>
      </div>
    </form>
  )
}
