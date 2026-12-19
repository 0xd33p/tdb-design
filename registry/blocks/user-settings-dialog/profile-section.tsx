import { type ReactNode, useState } from "react"

import { FieldError } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { AvatarField } from "./avatar-field"
import { SettingsRow } from "./settings-row"
import type { SettingsProfile, UserSettingsDialogLabels } from "./types"

const FULL_NAME_MAX = 30

export type ProfileSectionProps = {
  profile: SettingsProfile
  avatar?: ReactNode
  avatarRemoving?: boolean
  labels: UserSettingsDialogLabels
  onProfileSave?: (input: { fullName: string }) => void
  onAvatarUpload?: (blob: Blob) => Promise<void> | void
  onAvatarRemove?: () => Promise<void> | void
}

export function ProfileSection({
  profile,
  avatar,
  avatarRemoving,
  labels,
  onProfileSave,
  onAvatarUpload,
  onAvatarRemove,
}: ProfileSectionProps) {
  const [fullName, setFullName] = useState(profile.fullName)
  const [syncedName, setSyncedName] = useState(profile.fullName)
  const [error, setError] = useState<string | null>(null)

  if (syncedName !== profile.fullName) {
    setSyncedName(profile.fullName)
    setFullName(profile.fullName)
    setError(null)
  }

  function validate(value: string) {
    const trimmed = value.trim()
    if (!trimmed) return labels.account.nameRequired
    if (trimmed.length > FULL_NAME_MAX) return labels.account.nameTooLong
    return null
  }

  function saveIfChanged() {
    const nextError = validate(fullName)
    setError(nextError)
    if (nextError) return
    const trimmed = fullName.trim()
    setFullName(trimmed)
    if (trimmed === profile.fullName) return
    onProfileSave?.({ fullName: trimmed })
  }

  return (
    <div className="divide-y divide-border">
      <AvatarField
        name={profile.fullName}
        avatarUrl={profile.avatarUrl}
        avatar={avatar}
        labels={labels.account.avatar}
        cancelLabel={labels.cancel}
        removing={avatarRemoving}
        onUpload={onAvatarUpload}
        onRemove={onAvatarRemove}
      />
      <form
        onSubmit={(event) => event.preventDefault()}
        className="flex flex-col divide-y divide-border"
      >
        <SettingsRow label={labels.account.fullName} htmlFor="full_name">
          <div className="flex flex-col gap-2">
            <Input
              id="full_name"
              className="h-8"
              value={fullName}
              aria-invalid={error !== null}
              onChange={(event) => {
                setFullName(event.target.value)
                if (error) setError(null)
              }}
              onBlur={saveIfChanged}
            />
            {error ? <FieldError errors={[{ message: error }]} /> : null}
          </div>
        </SettingsRow>
        <SettingsRow label={labels.account.email}>
          <p className="truncate text-sm text-muted-foreground md:text-right">
            {profile.email}
          </p>
        </SettingsRow>
      </form>
    </div>
  )
}
