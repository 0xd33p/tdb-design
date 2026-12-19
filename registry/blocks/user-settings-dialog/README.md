# User Settings Dialog

Interactive dialog block for personal account settings. Keep labels, profile,
callbacks and tokens in props so the host app can connect real data and
localization.

The dialog opens from the user menu or a `trigger`, keeps the active section in
the `tab` prop (or internal state when uncontrolled), and switches between
three sections:

- **Account**: avatar upload with square crop, full name saved on blur, read-only
  email and password change with validation.
- **General**: appearance theme buttons and language select.
- **Create token**: personal access token form, one-time token reveal with copy
  and revocable token table with confirmation dialog.

`user-settings-dialog.tsx` composes the dialog shell, searchable section
navigation and the three panels. On desktop the navigation sits in a left
column; on mobile it scrolls horizontally above the content. Search filters
section labels and supports Enter to open the first match, Escape to close the
results without closing the dialog, and an empty state when nothing matches.

`defaults.ts` holds the English defaults, default profile and language options.
Pass `labels` to translate the block, `profile`, `avatar`, `onProfileSave`,
`onPasswordChange`, `onAvatarUpload` and `onAvatarRemove` for the account
section, `theme`, `language`, `languages` and their change callbacks for the
general section, and `tokens`, `tokensLoading`, `onCreateToken`, `onRevokeToken`
and `onTokenCopied` for tokens. `locale` controls date formatting in the token
table. `ignoreOutsidePress` lets the host keep the dialog open for elements in
an external overlay such as a toast container.

The avatar crop dialog uses `react-easy-crop` and produces a square PNG blob,
so the host validates and sends it with its normal avatar upload flow. The
token form validates a non-empty name and sends `{ name, expiresInDays }`,
where `expiresInDays` is `30`, `90`, `365` or `null` for never. `onCreateToken`
returns the one-time secret string to reveal, and `onRevokeToken` runs after the
confirmation dialog.
