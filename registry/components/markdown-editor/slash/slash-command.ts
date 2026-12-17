import { Extension } from "@tiptap/core"
import { ReactRenderer } from "@tiptap/react"
import { Suggestion } from "@tiptap/suggestion"

import { SlashMenu, type SlashMenuHandle } from "./slash-menu"
import { filterSlashItems, runSlashItem, type SlashItem } from "./slash-items"

type SlashCommandOptions = {
  onOpenMedia?: () => void
  onOpenFiles?: () => void
}

export const SlashCommand = Extension.create<SlashCommandOptions>({
  name: "slashCommand",
  addOptions() {
    return {
      onOpenMedia: undefined,
      onOpenFiles: undefined,
    }
  },
  addProseMirrorPlugins() {
    return [
      Suggestion<SlashItem, SlashItem>({
        editor: this.editor,
        char: "/",
        startOfLine: false,
        allowSpaces: false,
        placement: "bottom-start",
        offset: { mainAxis: 8, crossAxis: 0 },
        items: ({ query }) => filterSlashItems(query),
        command: ({ editor, range, props }) => {
          runSlashItem({
            editor,
            range,
            item: props,
            onOpenMedia: this.options.onOpenMedia,
            onOpenFiles: this.options.onOpenFiles,
          })
        },
        render: () => {
          let component: ReactRenderer<SlashMenuHandle> | null = null
          let unmount: (() => void) | null = null
          return {
            onStart(props) {
              component = new ReactRenderer(SlashMenu, {
                props,
                editor: props.editor,
                className: "z-50",
              })
              unmount = props.mount(component.element)
            },
            onUpdate(props) {
              component?.updateProps(props)
            },
            onKeyDown(props) {
              if (props.event.key === "Escape") {
                unmount?.()
                unmount = null
                component?.destroy()
                component = null
                return true
              }
              return component?.ref?.onKeyDown(props) ?? false
            },
            onExit() {
              unmount?.()
              unmount = null
              component?.destroy()
              component = null
            },
          }
        },
      }),
    ]
  },
})
