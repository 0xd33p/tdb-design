"use client"

import * as luma from './presets/luma/sonner'
import * as lyra from './presets/lyra/sonner'
import * as maia from './presets/maia/sonner'
import * as mira from './presets/mira/sonner'
import * as nova from './presets/nova/sonner'
import * as rhea from './presets/rhea/sonner'
import * as sera from './presets/sera/sonner'
import * as vega from './presets/vega/sonner'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Toaster } = preset
