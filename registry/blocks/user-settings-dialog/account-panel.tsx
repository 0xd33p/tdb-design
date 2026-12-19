import type { ReactNode } from "react"

import { PasswordSection } from "./password-section"
import { ProfileSection } from "./profile-section"
import type {
  SettingsProfile,
  UserSettingsDialogLabels,
} from "./types"

export type AccountPanelProps = {
  profile: SettingsProfile
  avatar?: ReactNode
  avatarRemoving?: boolean
  labels: UserSettingsDialogLabels
  onProfileSave?: (input: { fullName: string }) => void
  onPasswordChange?: (input: {
    currentPassword: string
    newPassword: string
  }) => Promise<void> | void
  onAvatarUpload?: (blob: Blob) => Promise<void> | void
  onAvatarRemove?: () => Promise<void> | void
}

export function AccountPanel({
  profile,
  avatar,
  avatarRemoving,
  labels,
  onProfileSave,
  onPasswordChange,
  onAvatarUpload,
  onAvatarRemove,
}: AccountPanelProps) {
  return (
    <div className="flex flex-col gap-8">
      <section>
        <h3 className="mb-2 text-sm font-semibold">
          {labels.account.profile}
        </h3>
        <ProfileSection
          profile={profile}
          avatar={avatar}
          avatarRemoving={avatarRemoving}
          labels={labels}
          onProfileSave={onProfileSave}
          onAvatarUpload={onAvatarUpload}
          onAvatarRemove={onAvatarRemove}
        />
      </section>
      <section>
        <h3 className="mb-2 text-sm font-semibold">
          {labels.account.password}
        </h3>
        <PasswordSection
          labels={labels}
          onPasswordChange={onPasswordChange}
        />
      </section>
    </div>
  )
}
