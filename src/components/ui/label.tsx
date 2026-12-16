"use client"

import * as luma from './presets/luma/label'
import * as lyra from './presets/lyra/label'
import * as maia from './presets/maia/label'
import * as mira from './presets/mira/label'
import * as nova from './presets/nova/label'
import * as rhea from './presets/rhea/label'
import * as sera from './presets/sera/label'
import * as vega from './presets/vega/label'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Label } = preset
