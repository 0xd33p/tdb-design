import { Fragment, useImperativeHandle, useState, type Ref } from "react"
import type { SuggestionProps } from "@tiptap/suggestion"

import { Button } from "@/components/ui/button"
import {
  slashGroupOrder,
  type SlashItem,
  type SlashItemGroup,
} from "./slash-items"

export type SlashMenuHandle = {
  onKeyDown: (props: { event: KeyboardEvent }) => boolean
}

type SlashMenuProps = SuggestionProps<SlashItem, SlashItem> & {
  ref?: Ref<SlashMenuHandle>
}

export function SlashMenu({
  items,
  command,
  query,
  ref,
}: SlashMenuProps) {
  const [selection, setSelection] = useState({ query, index: 0 })
  const activeIndex =
    items.length === 0
      ? -1
      : selection.query === query
        ? Math.min(selection.index, items.length - 1)
        : 0

  function selectItem(item: SlashItem | undefined) {
    if (!item) {
      return
    }
    command(item)
  }

  function moveSelection(step: number) {
    if (items.length === 0) {
      return
    }
    const nextIndex =
      (Math.max(activeIndex, 0) + step + items.length) % items.length
    setSelection({ query, index: nextIndex })
  }

  useImperativeHandle(ref, () => ({
    onKeyDown: ({ event }) => {
      if (event.key === "ArrowDown") {
        moveSelection(1)
        return true
      }
      if (event.key === "ArrowUp") {
        moveSelection(-1)
        return true
      }
      if (event.key === "Enter") {
        selectItem(items[activeIndex])
        return true
      }
      return false
    },
  }))

  if (items.length === 0) {
    return (
      <div
        role="listbox"
        aria-label="Editor commands"
        className="w-64 rounded-xl border bg-popover p-3 text-xs text-muted-foreground shadow-lg"
      >
        No commands found.
      </div>
    )
  }

  const groups = slashGroupOrder
    .map((group: SlashItemGroup) => ({
      group,
      items: items.filter((item) => item.group === group),
    }))
    .filter((group) => group.items.length > 0)

  return (
    <div
      role="listbox"
      aria-label="Editor commands"
      data-slot="slash-command-menu"
      className="w-64 overflow-hidden rounded-xl border bg-popover p-1 text-popover-foreground shadow-lg"
    >
      {groups.map((group, groupIndex) => (
        <Fragment key={group.group}>
          {groupIndex > 0 ? (
            <div
              role="presentation"
              aria-hidden="true"
              className="my-1 h-px bg-border"
            />
          ) : null}
          {group.items.map((item) => {
            const Icon = item.icon
            const itemIndex = items.indexOf(item)
            const selected = itemIndex === activeIndex
            return (
              <Button
                key={item.id}
                type="button"
                variant="ghost"
                size="sm"
                role="option"
                aria-selected={selected}
                data-selected={selected}
                className="h-8 w-full justify-start gap-2.5 rounded-lg px-2 font-normal text-muted-foreground data-[selected=true]:bg-muted data-[selected=true]:text-foreground"
                onMouseDown={(event) => event.preventDefault()}
                onMouseEnter={() =>
                  setSelection({ query, index: itemIndex })
                }
                onClick={() => selectItem(item)}
              >
                <Icon className="size-4 shrink-0" />
                <span className="truncate">{item.title}</span>
                {item.shortcut ? (
                  <span className="ml-auto font-mono text-[0.625rem] text-muted-foreground">
                    {item.shortcut}
                  </span>
                ) : null}
              </Button>
            )
          })}
        </Fragment>
      ))}
    </div>
  )
}
