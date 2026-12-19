import type { ReactElement, ReactNode } from "react"

export type SettingsTab = "account" | "general" | "tokens"

export type SettingsTheme = "system" | "light" | "dark"

export type SettingsOption = {
  value: string
  label: string
}

export type SettingsProfile = {
  fullName: string
  email: string
  avatarUrl?: string | null
}

export type SettingsToken = {
  id: string
  name: string
  prefix: string
  createdAt: string | null
  expiresAt: string | null
  lastUsedAt: string | null
}

export type SettingsTokenDraft = {
  name: string
  expiresInDays: 30 | 90 | 365 | null
}

export type SettingsTokenCreated = string | null | void

export type UserSettingsDialogLabels = {
  title: string
  description: string
  search: string
  noResults: string
  close: string
  cancel: string
  tabs: {
    account: string
    general: string
    tokens: string
  }
  account: {
    profile: string
    password: string
    avatar: {
      title: string
      hint: string
      upload: string
      remove: string
      cropTitle: string
      zoom: string
      save: string
      unreadable: string
    }
    fullName: string
    email: string
    nameRequired: string
    nameTooLong: string
    update: string
    currentPassword: string
    newPassword: string
    confirmPassword: string
    passwordRequired: string
    passwordMin: string
    passwordConfirmRequired: string
    passwordMismatch: string
    showPassword: string
    hidePassword: string
  }
  general: {
    appearance: string
    themes: Record<SettingsTheme, string>
    language: string
  }
  tokens: {
    name: string
    expiry: string
    nameRequired: string
    expiryOptions: Record<"30" | "90" | "365" | "never", string>
    create: string
    created: string
    copy: string
    token: string
    createdAt: string
    expiresAt: string
    lastUsed: string
    never: string
    notUsed: string
    empty: string
    revoke: string
    revokeConfirm: string
    loading: string
  }
}

export type UserSettingsDialogProps = {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  trigger?: ReactElement
  tab?: SettingsTab
  defaultTab?: SettingsTab
  onTabChange?: (tab: SettingsTab) => void
  profile?: SettingsProfile
  avatar?: ReactNode
  avatarRemoving?: boolean
  onProfileSave?: (input: { fullName: string }) => void
  onPasswordChange?: (input: {
    currentPassword: string
    newPassword: string
  }) => Promise<void> | void
  onAvatarUpload?: (blob: Blob) => Promise<void> | void
  onAvatarRemove?: () => Promise<void> | void
  theme?: SettingsTheme
  defaultTheme?: SettingsTheme
  onThemeChange?: (theme: SettingsTheme) => void
  language?: string
  defaultLanguage?: string
  languages?: SettingsOption[]
  onLanguageChange?: (language: string) => void
  tokens?: SettingsToken[]
  tokensLoading?: boolean
  locale?: string
  onCreateToken?: (draft: SettingsTokenDraft) => Promise<SettingsTokenCreated> | SettingsTokenCreated
  onRevokeToken?: (token: SettingsToken) => Promise<void> | void
  onTokenCopied?: () => void
  ignoreOutsidePress?: (target: Element) => boolean
  labels?: UserSettingsDialogLabels
}
