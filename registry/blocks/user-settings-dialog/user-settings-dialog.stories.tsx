import { expect, fn, screen, waitFor } from "storybook/test"

import preview from "../../../.storybook/preview"
import { AvatarCropDialog } from "./avatar-crop-dialog"
import { defaultLabels } from "./defaults"
import type { SettingsToken } from "./types"
import { UserSettingsDialog } from "./user-settings-dialog"

const profile = {
  fullName: "Maya Johnson",
  email: "maya@example.com",
  avatarUrl: "/avatars/person-5.webp",
}

const languages = [
  { value: "en", label: "English" },
  { value: "vi", label: "Vietnamese" },
]

const tokens: SettingsToken[] = [
  {
    id: "token-ci",
    name: "CI runner",
    prefix: "vcc_12ab34cd",
    createdAt: "2026-11-02T09:00:00Z",
    expiresAt: "2027-02-02T09:00:00Z",
    lastUsedAt: "2026-12-18T10:00:00Z",
  },
  {
    id: "token-local",
    name: "Local scripts",
    prefix: "vcc_deadbeef",
    createdAt: "2026-12-01T09:00:00Z",
    expiresAt: null,
    lastUsedAt: null,
  },
]

function samplePng() {
  const bytes = Uint8Array.from(
    atob(
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9Y9Z1ZkAAAAASUVORK5CYII=",
    ),
    (char) => char.charCodeAt(0),
  )
  return new File([bytes], "avatar.png", { type: "image/png" })
}

const meta = preview.meta({
  title: "Block/Application/User Settings Dialog",
  component: UserSettingsDialog,
  parameters: {
    layout: "fullscreen",
  },
})

export const Account = meta.story({
  args: {
    defaultOpen: true,
    profile,
    onProfileSave: fn(),
    onPasswordChange: fn(async () => undefined),
    onAvatarRemove: fn(async () => undefined),
  },
  play: async ({ args, userEvent }) => {
    const dialog = await screen.findByRole("dialog", { name: "Settings" })
    await waitFor(() => expect(dialog).toBeVisible())
    expect(getComputedStyle(dialog).overflow).toBe("hidden")
    await waitFor(() =>
      expect(
        screen.getByRole("heading", { name: "Account", level: 2 }),
      ).toBeVisible(),
    )
    expect(screen.getByRole("button", { name: "Account" })).toHaveAttribute(
      "aria-current",
      "page",
    )
    await waitFor(() =>
      expect(screen.getByText("maya@example.com")).toBeVisible(),
    )
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: "Upload photo" }),
      ).toBeVisible(),
    )
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: "Remove photo" }),
      ).toBeVisible(),
    )

    const nameInput = screen.getByRole("textbox", { name: "Full name" })
    await expect(nameInput).toHaveValue("Maya Johnson")
    await userEvent.clear(nameInput)
    await userEvent.tab()
    await waitFor(() =>
      expect(screen.getByText("Full name is required")).toBeVisible(),
    )
    await userEvent.type(nameInput, "Maya Chen")
    await userEvent.tab()
    await waitFor(() =>
      expect(args.onProfileSave).toHaveBeenCalledWith({
        fullName: "Maya Chen",
      }),
    )

    const current = screen.getByLabelText("Current Password")
    const next = screen.getByLabelText("New Password")
    const confirm = screen.getByLabelText("Confirm new password")
    await userEvent.type(current, "secret123")
    await userEvent.type(next, "newpass123")
    await userEvent.type(confirm, "different123")
    await userEvent.click(screen.getByRole("button", { name: "Update" }))
    await waitFor(() =>
      expect(screen.getByText("The passwords don't match")).toBeVisible(),
    )
    await expect(args.onPasswordChange).not.toHaveBeenCalled()

    await userEvent.clear(confirm)
    await userEvent.type(confirm, "newpass123")
    await userEvent.click(screen.getByRole("button", { name: "Update" }))
    await waitFor(() =>
      expect(args.onPasswordChange).toHaveBeenCalledWith({
        currentPassword: "secret123",
        newPassword: "newpass123",
      }),
    )
    await waitFor(() => expect(current).toHaveValue(""))

    await userEvent.click(screen.getByRole("button", { name: "Remove photo" }))
    await waitFor(() => expect(args.onAvatarRemove).toHaveBeenCalledOnce())
  },
})

export const AvatarUpload = meta.story({
  name: "Avatar upload",
  args: {
    defaultOpen: true,
    profile,
    onAvatarUpload: fn(async () => undefined),
  },
  play: async ({ args, userEvent }) => {
    await userEvent.upload(screen.getByTestId("avatar-file"), samplePng())
    const cropDialog = await screen.findByRole("dialog", {
      name: "Crop photo",
    })
    await waitFor(() => expect(cropDialog).toBeVisible())
    const save = screen.getByTestId("avatar-save")
    await waitFor(() => expect(save).toBeEnabled())
    await userEvent.click(save)
    await waitFor(() =>
      expect(args.onAvatarUpload).toHaveBeenCalledOnce(),
    )
    await waitFor(() =>
      expect(
        screen.queryByRole("dialog", { name: "Crop photo" }),
      ).toBeNull(),
    )
  },
})

export const General = meta.story({
  args: {
    defaultOpen: true,
    defaultTab: "general",
    languages,
    onThemeChange: fn(),
    onLanguageChange: fn(),
  },
  play: async ({ args, userEvent }) => {
    await screen.findByRole("dialog", { name: "Settings" })
    await waitFor(() =>
      expect(
        screen.getByRole("heading", { name: "General", level: 2 }),
      ).toBeVisible(),
    )
    const system = screen.getByRole("button", { name: "System" })
    await waitFor(() =>
      expect(system).toHaveAttribute("aria-pressed", "true"),
    )
    await userEvent.click(screen.getByRole("button", { name: "Dark" }))
    await waitFor(() =>
      expect(args.onThemeChange).toHaveBeenCalledWith("dark"),
    )
    await expect(
      screen.getByRole("button", { name: "Dark" }),
    ).toHaveAttribute("aria-pressed", "true")
    await expect(system).toHaveAttribute("aria-pressed", "false")

    await userEvent.click(
      screen.getByRole("combobox", { name: "Language" }),
    )
    await userEvent.click(
      await screen.findByRole("option", { name: "Vietnamese" }),
    )
    await waitFor(() =>
      expect(args.onLanguageChange).toHaveBeenCalledWith("vi"),
    )
    await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull())
  },
})

export const Tokens = meta.story({
  args: {
    defaultOpen: true,
    defaultTab: "tokens",
    tokens,
    onCreateToken: fn(async () => "vcc_secret_12345678"),
    onRevokeToken: fn(async () => undefined),
    onTokenCopied: fn(),
  },
  play: async ({ args, userEvent }) => {
    await screen.findByRole("dialog", { name: "Settings" })
    await waitFor(() =>
      expect(
        screen.getByRole("heading", { name: "Create token", level: 2 }),
      ).toBeVisible(),
    )
    await waitFor(() =>
      expect(screen.getByText("CI runner")).toBeVisible(),
    )
    await waitFor(() =>
      expect(screen.getByText("vcc_12ab34cd")).toBeVisible(),
    )
    await waitFor(() =>
      expect(screen.getByText("Not used yet")).toBeVisible(),
    )

    await userEvent.click(screen.getByTestId("api-token-create"))
    await waitFor(() =>
      expect(screen.getByText("Enter a name")).toBeVisible(),
    )
    await userEvent.type(
      screen.getByRole("textbox", { name: "Name" }),
      "CLI",
    )
    await userEvent.click(screen.getByTestId("api-token-create"))
    await waitFor(() =>
      expect(args.onCreateToken).toHaveBeenCalledWith({
        name: "CLI",
        expiresInDays: 90,
      }),
    )
    const secret = await screen.findByTestId("api-token-secret")
    await waitFor(() =>
      expect(secret).toHaveValue("vcc_secret_12345678"),
    )
    await waitFor(() =>
      expect(screen.getByRole("textbox", { name: "Name" })).toHaveValue(""),
    )

    await userEvent.click(screen.getByRole("button", { name: "Copy" }))
    await waitFor(() => expect(args.onTokenCopied).toHaveBeenCalledOnce())

    await userEvent.click(
      screen.getAllByRole("button", { name: "Revoke" })[0],
    )
    const alertDialog = await screen.findByRole("alertdialog")
    await waitFor(() => expect(alertDialog).toBeVisible())
    await waitFor(() =>
      expect(
        screen.getByText(
          "Revoke CI runner? Apps using it stop working at once.",
        ),
      ).toBeVisible(),
    )
    const confirm = Array.from(
      alertDialog.querySelectorAll("button"),
    ).find((button) => button.textContent?.trim() === "Revoke")
    expect(confirm).toBeDefined()
    await userEvent.click(confirm as HTMLButtonElement)
    await waitFor(() =>
      expect(args.onRevokeToken).toHaveBeenCalledWith(tokens[0]),
    )
  },
})

export const EmptyTokens = meta.story({
  name: "Empty tokens",
  args: {
    defaultOpen: true,
    defaultTab: "tokens",
    tokens: [],
  },
  play: async () => {
    await screen.findByRole("dialog", { name: "Settings" })
    await waitFor(() =>
      expect(screen.getByText("No tokens yet")).toBeVisible(),
    )
    expect(screen.queryByRole("table")).toBeNull()
  },
})

export const TokensLoading = meta.story({
  name: "Tokens loading",
  args: {
    defaultOpen: true,
    defaultTab: "tokens",
    tokens,
    tokensLoading: true,
  },
  play: async () => {
    await screen.findByRole("dialog", { name: "Settings" })
    await waitFor(() =>
      expect(screen.getByText("Loading tokens")).toBeVisible(),
    )
    expect(screen.queryByRole("table")).toBeNull()
  },
})

export const SearchTabs = meta.story({
  name: "Search tabs",
  args: {
    defaultOpen: true,
    onTabChange: fn(),
  },
  play: async ({ args, userEvent }) => {
    await screen.findByRole("dialog", { name: "Settings" })
    const search = screen.getByRole("combobox", { name: "Search" })
    await userEvent.type(search, "gen")
    await waitFor(() =>
      expect(screen.getByRole("option", { name: "General" })).toBeVisible(),
    )
    await userEvent.keyboard("{Escape}")
    await waitFor(() => expect(screen.queryByRole("listbox")).toBeNull())
    expect(screen.getByRole("dialog", { name: "Settings" })).toBeVisible()

    await userEvent.clear(search)
    await userEvent.type(search, "token")
    await waitFor(() =>
      expect(
        screen.getByRole("option", { name: "Create token" }),
      ).toBeVisible(),
    )
    await userEvent.keyboard("{Enter}")
    await waitFor(() =>
      expect(
        screen.getByRole("heading", { name: "Create token", level: 2 }),
      ).toBeVisible(),
    )
    expect(args.onTabChange).toHaveBeenCalledWith("tokens")
    await expect(search).toHaveValue("")
  },
})

export const SearchNoResults = meta.story({
  name: "Search no results",
  args: {
    defaultOpen: true,
  },
  play: async ({ userEvent }) => {
    await screen.findByRole("dialog", { name: "Settings" })
    await userEvent.type(
      screen.getByRole("combobox", { name: "Search" }),
      "zzz",
    )
    await waitFor(() =>
      expect(screen.getByText("No results found.")).toBeVisible(),
    )
  },
})

export const Mobile = meta.story({
  args: {
    defaultOpen: true,
  },
  globals: {
    viewport: { value: "mobile" },
  },
  play: async ({ userEvent }) => {
    const dialog = await screen.findByRole("dialog", { name: "Settings" })
    expect(dialog.getBoundingClientRect().width).toBeLessThanOrEqual(
      window.innerWidth,
    )
    expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(
      window.innerWidth + 1,
    )
    const general = screen.getByRole("button", { name: "General" })
    await waitFor(() => expect(general).toBeVisible())
    await userEvent.click(general)
    await waitFor(() =>
      expect(
        screen.getByRole("heading", { name: "General", level: 2 }),
      ).toBeVisible(),
    )
    await waitFor(() =>
      expect(
        screen.getByRole("combobox", { name: "Language" }),
      ).toBeVisible(),
    )
    await userEvent.click(screen.getByRole("button", { name: "Close" }))
    await waitFor(() =>
      expect(
        screen.queryByRole("dialog", { name: "Settings" }),
      ).toBeNull(),
    )
  },
})

export const RevokeConfirmation = meta.story({
  name: "Revoke confirmation",
  args: {
    defaultOpen: true,
    defaultTab: "tokens",
    tokens,
    onRevokeToken: fn(async () => undefined),
  },
  play: async ({ userEvent }) => {
    await screen.findByRole("dialog", { name: "Settings" })
    await userEvent.click(
      screen.getAllByRole("button", { name: "Revoke" })[0],
    )
    const alertDialog = await screen.findByRole("alertdialog")
    await waitFor(() => expect(alertDialog).toBeVisible())
    await waitFor(() =>
      expect(
        screen.getByText(
          "Revoke CI runner? Apps using it stop working at once.",
        ),
      ).toBeVisible(),
    )
  },
})

export const AvatarCrop = meta.story({
  name: "Avatar crop dialog",
  render: () => (
    <AvatarCropDialog
      source="/avatars/person-5.webp"
      labels={defaultLabels.account.avatar}
      cancelLabel={defaultLabels.cancel}
      onCancel={fn()}
      onSave={fn(async () => undefined)}
    />
  ),
  play: async () => {
    const dialog = await screen.findByRole("dialog", { name: "Crop photo" })
    await waitFor(() => expect(dialog).toBeVisible())
    await waitFor(() =>
      expect(screen.getByRole("group", { name: "Zoom" })).toBeVisible(),
    )
    expect(screen.getByRole("button", { name: "Cancel" })).toBeVisible()
    expect(screen.getByTestId("avatar-save")).toBeVisible()
  },
})
