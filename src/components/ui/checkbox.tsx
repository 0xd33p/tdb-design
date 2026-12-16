"use client"

import * as luma from './presets/luma/checkbox'
import * as lyra from './presets/lyra/checkbox'
import * as maia from './presets/maia/checkbox'
import * as mira from './presets/mira/checkbox'
import * as nova from './presets/nova/checkbox'
import * as rhea from './presets/rhea/checkbox'
import * as sera from './presets/sera/checkbox'
import * as vega from './presets/vega/checkbox'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Checkbox } = preset
