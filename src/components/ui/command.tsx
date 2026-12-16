"use client"

import * as luma from './presets/luma/command'
import * as lyra from './presets/lyra/command'
import * as maia from './presets/maia/command'
import * as mira from './presets/mira/command'
import * as nova from './presets/nova/command'
import * as rhea from './presets/rhea/command'
import * as sera from './presets/sera/command'
import * as vega from './presets/vega/command'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Command, CommandDialog, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem, CommandShortcut, CommandSeparator } = preset
