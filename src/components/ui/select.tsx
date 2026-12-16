"use client"

import * as luma from './presets/luma/select'
import * as lyra from './presets/lyra/select'
import * as maia from './presets/maia/select'
import * as mira from './presets/mira/select'
import * as nova from './presets/nova/select'
import * as rhea from './presets/rhea/select'
import * as sera from './presets/sera/select'
import * as vega from './presets/vega/select'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectScrollDownButton, SelectScrollUpButton, SelectSeparator, SelectTrigger, SelectValue } = preset
