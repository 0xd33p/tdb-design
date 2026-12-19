import { Button } from "@/components/ui/button"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Empty, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { Spinner } from "@/components/ui/spinner"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { SettingsToken, UserSettingsDialogLabels } from "./types"

function formatDate(value: string | null, locale: string, fallback = "") {
  return value ? new Date(value).toLocaleDateString(locale) : fallback
}

export type TokenListProps = {
  tokens: SettingsToken[]
  loading?: boolean
  labels: UserSettingsDialogLabels
  locale: string
  onRevoke?: (token: SettingsToken) => Promise<void> | void
}

function RevokeToken({
  token,
  labels,
  onRevoke,
}: {
  token: SettingsToken
  labels: UserSettingsDialogLabels
  onRevoke?: (token: SettingsToken) => Promise<void> | void
}) {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="outline" size="sm" />}>
        {labels.tokens.revoke}
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{labels.tokens.revoke}</AlertDialogTitle>
          <AlertDialogDescription>
            {labels.tokens.revokeConfirm.replace("{{name}}", token.name)}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>{labels.cancel}</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            onClick={() => {
              void Promise.resolve(onRevoke?.(token)).catch(() => undefined)
            }}
          >
            {labels.tokens.revoke}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export function TokenList({
  tokens,
  loading = false,
  labels,
  locale,
  onRevoke,
}: TokenListProps) {
  if (loading) {
    return (
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Spinner aria-hidden="true" />
        <span>{labels.tokens.loading}</span>
      </div>
    )
  }

  if (tokens.length === 0) {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyTitle>{labels.tokens.empty}</EmptyTitle>
        </EmptyHeader>
      </Empty>
    )
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>{labels.tokens.name}</TableHead>
          <TableHead>{labels.tokens.token}</TableHead>
          <TableHead>{labels.tokens.createdAt}</TableHead>
          <TableHead>{labels.tokens.expiresAt}</TableHead>
          <TableHead>{labels.tokens.lastUsed}</TableHead>
          <TableHead />
        </TableRow>
      </TableHeader>
      <TableBody>
        {tokens.map((token) => (
          <TableRow key={token.id}>
            <TableCell>{token.name}</TableCell>
            <TableCell>
              <code>{token.prefix}</code>
            </TableCell>
            <TableCell>
              {formatDate(token.createdAt, locale)}
            </TableCell>
            <TableCell>
              {formatDate(token.expiresAt, locale, labels.tokens.never)}
            </TableCell>
            <TableCell>
              {formatDate(token.lastUsedAt, locale, labels.tokens.notUsed)}
            </TableCell>
            <TableCell>
              <RevokeToken
                token={token}
                labels={labels}
                onRevoke={onRevoke}
              />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
