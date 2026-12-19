import type {
  SettingsOption,
  SettingsProfile,
  SettingsTheme,
  UserSettingsDialogLabels,
} from "./types"

export const defaultProfile: SettingsProfile = {
  fullName: "Maya Johnson",
  email: "maya@example.com",
  avatarUrl: "/avatars/person-5.webp",
}

export const defaultLanguages: SettingsOption[] = [
  { value: "en", label: "English" },
  { value: "vi", label: "Vietnamese" },
]

export const defaultTheme: SettingsTheme = "system"

export const defaultLanguage = "en"

export const defaultLabels: UserSettingsDialogLabels = {
  title: "Settings",
  description: "Manage your account settings and preferences",
  search: "Search",
  noResults: "No results found.",
  close: "Close",
  cancel: "Cancel",
  tabs: {
    account: "Account",
    general: "General",
    tokens: "Create token",
  },
  account: {
    profile: "Profile",
    password: "Password",
    avatar: {
      title: "Avatar",
      hint: "PNG, JPEG or WebP, up to 5 MB.",
      upload: "Upload photo",
      remove: "Remove photo",
      cropTitle: "Crop photo",
      zoom: "Zoom",
      save: "Save",
      unreadable: "This image cannot be opened",
    },
    fullName: "Full name",
    email: "Email",
    nameRequired: "Full name is required",
    nameTooLong: "Full name must be 30 characters or fewer",
    update: "Update",
    currentPassword: "Current Password",
    newPassword: "New Password",
    confirmPassword: "Confirm new password",
    passwordRequired: "Password is required",
    passwordMin: "Password must be at least 8 characters",
    passwordConfirmRequired: "Password confirmation is required",
    passwordMismatch: "The passwords don't match",
    showPassword: "Show password",
    hidePassword: "Hide password",
  },
  general: {
    appearance: "Appearance",
    themes: {
      system: "System",
      light: "Light",
      dark: "Dark",
    },
    language: "Language",
  },
  tokens: {
    name: "Name",
    expiry: "Expires",
    nameRequired: "Enter a name",
    expiryOptions: {
      "30": "30 days",
      "90": "90 days",
      "365": "1 year",
      never: "Never",
    },
    create: "Create token",
    created: "Copy this token now. It will not be shown again.",
    copy: "Copy",
    token: "Token",
    createdAt: "Created",
    expiresAt: "Expires",
    lastUsed: "Last used",
    never: "Never",
    notUsed: "Not used yet",
    empty: "No tokens yet",
    revoke: "Revoke",
    revokeConfirm: "Revoke {{name}}? Apps using it stop working at once.",
    loading: "Loading tokens",
  },
}
