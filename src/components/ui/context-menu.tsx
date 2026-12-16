"use client"

import * as luma from './presets/luma/context-menu'
import * as lyra from './presets/lyra/context-menu'
import * as maia from './presets/maia/context-menu'
import * as mira from './presets/mira/context-menu'
import * as nova from './presets/nova/context-menu'
import * as rhea from './presets/rhea/context-menu'
import * as sera from './presets/sera/context-menu'
import * as vega from './presets/vega/context-menu'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem, ContextMenuCheckboxItem, ContextMenuRadioItem, ContextMenuLabel, ContextMenuSeparator, ContextMenuShortcut, ContextMenuGroup, ContextMenuPortal, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuRadioGroup } = preset
