"use client"

import * as luma from './presets/luma/progress'
import * as lyra from './presets/lyra/progress'
import * as maia from './presets/maia/progress'
import * as mira from './presets/mira/progress'
import * as nova from './presets/nova/progress'
import * as rhea from './presets/rhea/progress'
import * as sera from './presets/sera/progress'
import * as vega from './presets/vega/progress'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Progress, ProgressTrack, ProgressIndicator, ProgressLabel, ProgressValue } = preset
