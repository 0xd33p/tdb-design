import { useState } from "react"

import { TokenForm } from "./token-form"
import { TokenList } from "./token-list"
import { TokenSecret } from "./token-secret"
import type {
  SettingsToken,
  SettingsTokenDraft,
  UserSettingsDialogLabels,
} from "./types"

export type TokensPanelProps = {
  labels: UserSettingsDialogLabels
  locale: string
  tokens: SettingsToken[]
  loading?: boolean
  onCreateToken?: (draft: SettingsTokenDraft) => Promise<string | null | void> | string | null | void
  onRevokeToken?: (token: SettingsToken) => Promise<void> | void
  onTokenCopied?: () => void
}

export function TokensPanel({
  labels,
  locale,
  tokens,
  loading,
  onCreateToken,
  onRevokeToken,
  onTokenCopied,
}: TokensPanelProps) {
  const [newToken, setNewToken] = useState<string | null>(null)

  async function create(draft: SettingsTokenDraft) {
    const token = await onCreateToken?.(draft)
    if (typeof token === "string" && token) {
      setNewToken(token)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <TokenForm labels={labels} onCreate={create} />
      {newToken ? (
        <TokenSecret
          token={newToken}
          labels={labels}
          onCopied={onTokenCopied}
        />
      ) : null}
      <TokenList
        tokens={tokens}
        loading={loading}
        labels={labels}
        locale={locale}
        onRevoke={onRevokeToken}
      />
    </div>
  )
}
