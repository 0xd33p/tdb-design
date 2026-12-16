"use client"

import * as luma from './presets/luma/toggle'
import * as lyra from './presets/lyra/toggle'
import * as maia from './presets/maia/toggle'
import * as mira from './presets/mira/toggle'
import * as nova from './presets/nova/toggle'
import * as rhea from './presets/rhea/toggle'
import * as sera from './presets/sera/toggle'
import * as vega from './presets/vega/toggle'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Toggle, toggleVariants } = preset
