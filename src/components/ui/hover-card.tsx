"use client"

import * as luma from './presets/luma/hover-card'
import * as lyra from './presets/lyra/hover-card'
import * as maia from './presets/maia/hover-card'
import * as mira from './presets/mira/hover-card'
import * as nova from './presets/nova/hover-card'
import * as rhea from './presets/rhea/hover-card'
import * as sera from './presets/sera/hover-card'
import * as vega from './presets/vega/hover-card'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { HoverCard, HoverCardTrigger, HoverCardContent } = preset
