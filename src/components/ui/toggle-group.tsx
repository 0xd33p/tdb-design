"use client"

import * as luma from './presets/luma/toggle-group'
import * as lyra from './presets/lyra/toggle-group'
import * as maia from './presets/maia/toggle-group'
import * as mira from './presets/mira/toggle-group'
import * as nova from './presets/nova/toggle-group'
import * as rhea from './presets/rhea/toggle-group'
import * as sera from './presets/sera/toggle-group'
import * as vega from './presets/vega/toggle-group'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { ToggleGroup, ToggleGroupItem } = preset
