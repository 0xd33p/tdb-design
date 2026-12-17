"use client"

import { useRef, useState, useSyncExternalStore } from "react"
import { SearchIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"

const MOBILE_QUERY = "(max-width: 767px)"

function subscribeToMobile(callback: () => void) {
  const mediaQuery = window.matchMedia(MOBILE_QUERY)
  mediaQuery.addEventListener("change", callback)
  return () => mediaQuery.removeEventListener("change", callback)
}

function getMobileSnapshot() {
  return window.matchMedia(MOBILE_QUERY).matches
}

function getServerSnapshot() {
  return false
}

export type SearchInputVariant = "default" | "inline"

export type SearchInputProps = {
  "aria-label": string
  placeholder?: string
  className?: string
  variant?: SearchInputVariant
  onValueChange?: (value: string) => void
}

export function SearchInput({
  "aria-label": ariaLabel,
  placeholder = "Search...",
  className,
  variant = "default",
  onValueChange,
}: SearchInputProps) {
  const [query, setQuery] = useState("")
  const [isExpanded, setIsExpanded] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const isMobile = useSyncExternalStore(
    subscribeToMobile,
    getMobileSnapshot,
    getServerSnapshot,
  )
  const isCollapsed = isMobile && !isExpanded && !query

  const expand = () => {
    setIsExpanded(true)
    inputRef.current?.focus()
  }

  return (
    <InputGroup
      className={cn(
        "h-8 transition-all duration-200",
        variant === "inline" && "w-fit",
        className,
        isCollapsed && "w-8",
      )}
      onBlur={(event) => {
        if (
          isMobile &&
          !query &&
          !event.currentTarget.contains(event.relatedTarget as Node | null)
        ) {
          setIsExpanded(false)
        }
      }}
    >
      {isCollapsed ? (
        <InputGroupAddon
          role="button"
          tabIndex={0}
          aria-label={ariaLabel}
          className="w-full cursor-pointer justify-center p-0"
          onClick={expand}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault()
              expand()
            }
          }}
        >
          <SearchIcon />
        </InputGroupAddon>
      ) : (
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
      )}
      <InputGroupInput
        ref={inputRef}
        aria-label={ariaLabel}
        aria-hidden={isCollapsed || undefined}
        placeholder={placeholder}
        value={query}
        tabIndex={isCollapsed ? -1 : undefined}
        className={cn(
          isCollapsed &&
            "pointer-events-none w-0! flex-none p-0! pl-0! opacity-0",
        )}
        onChange={(event) => {
          setQuery(event.target.value)
          onValueChange?.(event.target.value)
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape" && isMobile && !query) {
            inputRef.current?.blur()
            setIsExpanded(false)
          }
        }}
      />
      {!isCollapsed && query ? (
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            size="icon-xs"
            aria-label="Clear search"
            onClick={() => {
              setQuery("")
              onValueChange?.("")
              inputRef.current?.focus()
            }}
          >
            <XIcon />
          </InputGroupButton>
        </InputGroupAddon>
      ) : null}
    </InputGroup>
  )
}
