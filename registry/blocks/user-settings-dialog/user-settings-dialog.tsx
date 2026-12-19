"use client"

import {
  KeyRound,
  Settings as SettingsIcon,
  User as UserIcon,
  XIcon,
} from "lucide-react"
import { useRef, useState } from "react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { AccountPanel } from "./account-panel"
import {
  defaultLabels,
  defaultLanguage,
  defaultLanguages,
  defaultProfile,
  defaultTheme as initialTheme,
} from "./defaults"
import { GeneralPanel } from "./general-panel"
import {
  SettingsNavigation,
  type SettingsTabItem,
} from "./settings-navigation"
import { TokensPanel } from "./tokens-panel"
import type { SettingsTab, UserSettingsDialogProps } from "./types"

export type { UserSettingsDialogLabels, UserSettingsDialogProps } from "./types"
export type { SettingsTab } from "./types"

export function UserSettingsDialog({
  open,
  defaultOpen = false,
  onOpenChange,
  trigger,
  tab,
  defaultTab = "account",
  onTabChange,
  profile = defaultProfile,
  avatar,
  avatarRemoving,
  onProfileSave,
  onPasswordChange,
  onAvatarUpload,
  onAvatarRemove,
  theme,
  defaultTheme,
  onThemeChange,
  language,
  defaultLanguage: initialLanguage,
  languages = defaultLanguages,
  onLanguageChange,
  tokens = [],
  tokensLoading,
  locale = "en",
  onCreateToken,
  onRevokeToken,
  onTokenCopied,
  ignoreOutsidePress,
  labels: labelsProp,
}: UserSettingsDialogProps) {
  const labels = labelsProp ?? defaultLabels
  const [internalOpen, setInternalOpen] = useState(defaultOpen)
  const [internalTab, setInternalTab] = useState(defaultTab)
  const [query, setQuery] = useState("")
  const [searchOpen, setSearchOpen] = useState(false)
  const contentRef = useRef<HTMLDivElement>(null)
  const isOpen = open ?? internalOpen
  const activeTab = tab ?? internalTab
  const trimmedQuery = query.trim()
  const tabs: SettingsTabItem[] = [
    {
      value: "account",
      title: labels.tabs.account,
      Icon: UserIcon,
    },
    {
      value: "general",
      title: labels.tabs.general,
      Icon: SettingsIcon,
    },
    {
      value: "tokens",
      title: labels.tabs.tokens,
      Icon: KeyRound,
      startsGroup: true,
    },
  ]
  const activeItem = tabs.find((item) => item.value === activeTab) ?? tabs[0]
  const matchingItems =
    trimmedQuery.length === 0
      ? []
      : tabs.filter((item) =>
          item.title
            .toLocaleLowerCase()
            .includes(trimmedQuery.toLocaleLowerCase()),
        )
  const showSearchResults = searchOpen && trimmedQuery.length > 0

  function handleOpenChange(next: boolean) {
    if (open === undefined) setInternalOpen(next)
    onOpenChange?.(next)
  }

  function changeTab(next: SettingsTab) {
    if (tab === undefined) setInternalTab(next)
    onTabChange?.(next)
  }

  function selectTab(item: SettingsTabItem) {
    changeTab(item.value)
    setQuery("")
    setSearchOpen(false)
  }

  function requestClose() {
    const focused = document.activeElement
    if (
      focused instanceof HTMLElement &&
      contentRef.current?.contains(focused)
    ) {
      focused.blur()
    }
    setQuery("")
    setSearchOpen(false)
    handleOpenChange(false)
  }

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(next, details) => {
        if (next) {
          handleOpenChange(true)
          return
        }
        if (details.reason === "escape-key" && showSearchResults) {
          details.cancel()
          setSearchOpen(false)
          return
        }
        if (
          details.reason === "outside-press" &&
          details.event.target instanceof Element &&
          ignoreOutsidePress?.(details.event.target)
        ) {
          details.cancel()
          return
        }
        requestClose()
      }}
    >
      {trigger ? <DialogTrigger render={trigger} /> : null}
      <DialogContent
        ref={contentRef}
        initialFocus={contentRef}
        tabIndex={-1}
        showCloseButton={false}
        className="h-[calc(100dvh-1rem)] w-[calc(100vw-1rem)] max-w-none gap-0 overflow-hidden p-0 sm:h-[min(760px,calc(100dvh-3rem))] sm:w-[min(1040px,calc(100vw-4rem))] sm:max-w-none"
      >
        <div className="flex h-full min-h-0 flex-col">
          <div className="shrink-0 border-b bg-sidebar px-6 py-4 text-sidebar-foreground">
            <DialogTitle className="text-base font-semibold">
              {labels.title}
            </DialogTitle>
            <DialogDescription className="sr-only">
              {labels.description}
            </DialogDescription>
          </div>
          <div className="flex min-h-0 flex-1 flex-col overflow-hidden md:flex-row">
            <SettingsNavigation
              labels={labels}
              tabs={tabs}
              activeTab={activeTab}
              query={query}
              matchingItems={matchingItems}
              showSearchResults={showSearchResults}
              onQueryChange={setQuery}
              onSearchOpenChange={setSearchOpen}
              onSelect={selectTab}
              onTabChange={changeTab}
            />
            <ScrollArea
              key={activeTab}
              className="min-h-0 flex-1 bg-sidebar text-sidebar-foreground"
            >
              <div className="p-3">
                <h2 className="mb-2 text-base font-semibold">
                  {activeItem.title}
                </h2>
                {activeTab === "account" ? (
                  <AccountPanel
                    profile={profile}
                    avatar={avatar}
                    avatarRemoving={avatarRemoving}
                    labels={labels}
                    onProfileSave={onProfileSave}
                    onPasswordChange={onPasswordChange}
                    onAvatarUpload={onAvatarUpload}
                    onAvatarRemove={onAvatarRemove}
                  />
                ) : null}
                {activeTab === "general" ? (
                  <GeneralPanel
                    labels={labels}
                    theme={theme}
                    defaultTheme={defaultTheme ?? initialTheme}
                    onThemeChange={onThemeChange}
                    language={language}
                    defaultLanguage={initialLanguage ?? defaultLanguage}
                    languages={languages}
                    onLanguageChange={onLanguageChange}
                  />
                ) : null}
                {activeTab === "tokens" ? (
                  <TokensPanel
                    labels={labels}
                    locale={locale}
                    tokens={tokens}
                    loading={tokensLoading}
                    onCreateToken={onCreateToken}
                    onRevokeToken={onRevokeToken}
                    onTokenCopied={onTokenCopied}
                  />
                ) : null}
              </div>
            </ScrollArea>
          </div>
        </div>
        <DialogClose
          render={
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              className="absolute top-4 right-4 bg-secondary"
              aria-label={labels.close}
            />
          }
        >
          <XIcon />
        </DialogClose>
      </DialogContent>
    </Dialog>
  )
}
