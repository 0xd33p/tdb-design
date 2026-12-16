import * as luma from './presets/luma/direction'
import * as lyra from './presets/lyra/direction'
import * as maia from './presets/maia/direction'
import * as mira from './presets/mira/direction'
import * as nova from './presets/nova/direction'
import * as rhea from './presets/rhea/direction'
import * as sera from './presets/sera/direction'
import * as vega from './presets/vega/direction'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { DirectionProvider, useDirection } = preset
