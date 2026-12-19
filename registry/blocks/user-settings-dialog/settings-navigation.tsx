import { type LucideIcon, SearchIcon } from "lucide-react"
import { Fragment } from "react"

import { Button } from "@/components/ui/button"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"
import type { SettingsTab, UserSettingsDialogLabels } from "./types"

const NAV_ITEM =
  "flex h-8 shrink-0 items-center gap-2 rounded-lg px-2.5 text-left text-sm whitespace-nowrap transition-colors outline-none hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0"
const NAV_ACTIVE =
  "bg-sidebar-accent font-medium text-sidebar-accent-foreground"

export type SettingsTabItem = {
  value: SettingsTab
  title: string
  Icon: LucideIcon
  startsGroup?: boolean
}

export type SettingsNavigationProps = {
  labels: UserSettingsDialogLabels
  tabs: SettingsTabItem[]
  activeTab: SettingsTab
  query: string
  matchingItems: SettingsTabItem[]
  showSearchResults: boolean
  onQueryChange: (value: string) => void
  onSearchOpenChange: (open: boolean) => void
  onSelect: (item: SettingsTabItem) => void
  onTabChange: (tab: SettingsTab) => void
}

export function SettingsNavigation({
  labels,
  tabs,
  activeTab,
  query,
  matchingItems,
  showSearchResults,
  onQueryChange,
  onSearchOpenChange,
  onSelect,
  onTabChange,
}: SettingsNavigationProps) {
  function revealActiveTab(node: HTMLButtonElement | null) {
    if (!node || typeof window === "undefined") return
    if (
      window.matchMedia("(max-width: 767px)").matches &&
      node.dataset.active === "true"
    ) {
      node.scrollIntoView({ block: "nearest", inline: "nearest" })
    }
  }

  return (
    <nav
      aria-label={labels.title}
      className="shrink-0 border-b bg-sidebar text-sidebar-foreground md:w-60 md:border-r md:border-b-0"
    >
      <div className="px-3 pt-3 pb-2 md:pb-3">
        <div className="relative">
          <InputGroup>
            <InputGroupAddon>
              <SearchIcon />
            </InputGroupAddon>
            <InputGroupInput
              value={query}
              onChange={(event) => {
                onQueryChange(event.target.value)
                onSearchOpenChange(true)
              }}
              onFocus={() => onSearchOpenChange(true)}
              onBlur={(event) => {
                const next = event.relatedTarget
                if (
                  !(
                    next instanceof Element &&
                    next.closest("#settings-search-results")
                  )
                ) {
                  onSearchOpenChange(false)
                }
              }}
              onKeyDown={(event) => {
                if (event.key === "Escape" && showSearchResults) {
                  event.stopPropagation()
                  onSearchOpenChange(false)
                }
                if (
                  event.key === "Enter" &&
                  showSearchResults &&
                  matchingItems.length > 0
                ) {
                  event.preventDefault()
                  onSelect(matchingItems[0])
                }
              }}
              placeholder={labels.search}
              aria-label={labels.search}
              role="combobox"
              aria-expanded={showSearchResults}
              aria-controls="settings-search-results"
              aria-autocomplete="list"
              data-testid="settings-search"
            />
          </InputGroup>
          {showSearchResults ? (
            <div
              id="settings-search-results"
              role={matchingItems.length === 0 ? "status" : "listbox"}
              aria-label={labels.search}
              className="absolute inset-x-0 top-full z-20 mt-1 rounded-lg bg-popover p-2.5 text-xs text-popover-foreground shadow-md ring-1 ring-foreground/10"
            >
              {matchingItems.length === 0 ? (
                <p className="py-2 text-center text-muted-foreground">
                  {labels.noResults}
                </p>
              ) : (
                <div className="flex flex-col">
                  {matchingItems.map((item) => {
                    const active = activeTab === item.value
                    return (
                      <Button
                        key={item.value}
                        type="button"
                        variant="ghost"
                        role="option"
                        aria-selected={active}
                        className="w-full justify-start"
                        onClick={() => onSelect(item)}
                      >
                        <item.Icon />
                        <span className="truncate">{item.title}</span>
                      </Button>
                    )
                  })}
                </div>
              )}
            </div>
          ) : null}
        </div>
      </div>
      <div className="overflow-x-auto">
        <div className="flex w-max items-center gap-1 p-2 pt-0 md:w-full md:flex-col md:items-stretch md:p-3 md:pt-0">
          {tabs.map((item, index) => {
            const active = activeTab === item.value
            return (
              <Fragment key={item.value}>
                {item.startsGroup && index > 0 ? (
                  <Separator className="mx-1 hidden md:mx-0 md:my-2 md:block" />
                ) : null}
                <button
                  ref={revealActiveTab}
                  type="button"
                  data-active={active}
                  aria-current={active ? "page" : undefined}
                  onClick={() => onTabChange(item.value)}
                  className={cn(
                    NAV_ITEM,
                    "w-auto md:w-full",
                    active && NAV_ACTIVE,
                  )}
                >
                  <item.Icon className="hidden md:block" />
                  <span className="truncate">{item.title}</span>
                </button>
              </Fragment>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
