import { Pencil } from "lucide-react"
import { type ChangeEvent, type ReactNode, useRef, useState } from "react"

import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { PersonAvatar } from "@/registry/components/person-avatar/person-avatar"
import { AvatarCropDialog } from "./avatar-crop-dialog"
import { SettingsRow } from "./settings-row"
import type { UserSettingsDialogLabels } from "./types"

const ACCEPTED_TYPES = "image/jpeg,image/png,image/webp"

export type AvatarFieldProps = {
  name: string
  avatarUrl?: string | null
  avatar?: ReactNode
  labels: UserSettingsDialogLabels["account"]["avatar"]
  cancelLabel: string
  removing?: boolean
  onUpload?: (blob: Blob) => Promise<void> | void
  onRemove?: () => Promise<void> | void
}

export function AvatarField({
  name,
  avatarUrl,
  avatar,
  labels,
  cancelLabel,
  removing = false,
  onUpload,
  onRemove,
}: AvatarFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [source, setSource] = useState<string | null>(null)

  function closeCrop() {
    setSource((current) => {
      if (current) URL.revokeObjectURL(current)
      return null
    })
  }

  function pick(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ""
    if (file) setSource(URL.createObjectURL(file))
  }

  async function upload(blob: Blob) {
    await onUpload?.(blob)
    closeCrop()
  }

  function remove() {
    void Promise.resolve(onRemove?.()).catch(() => undefined)
  }

  const avatarMark = avatar ?? (
    <PersonAvatar
      person={{ name, avatarUrl: avatarUrl ?? undefined }}
      className="size-12"
    />
  )

  return (
    <>
      <SettingsRow label={labels.title} description={labels.hint}>
        <div className="flex md:justify-end">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              aria-label={labels.upload}
              data-testid="avatar-upload"
              className="group/avatar-edit relative inline-flex rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              {avatarMark}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-full bg-primary opacity-100 transition-opacity md:opacity-0 md:group-hover/avatar-edit:opacity-100 md:group-focus-visible/avatar-edit:opacity-100"
              >
                <Pencil className="size-4 text-primary-foreground" />
              </span>
            </button>
            {avatarUrl && onRemove ? (
              <Button type="button" variant="ghost" onClick={remove} disabled={removing}>
                {removing && <Spinner />}
                {labels.remove}
              </Button>
            ) : null}
          </div>
        </div>
      </SettingsRow>
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED_TYPES}
        hidden
        onChange={pick}
        data-testid="avatar-file"
      />
      {source ? (
        <AvatarCropDialog
          key={source}
          source={source}
          labels={labels}
          cancelLabel={cancelLabel}
          onCancel={closeCrop}
          onSave={upload}
        />
      ) : null}
    </>
  )
}
