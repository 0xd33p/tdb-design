import * as luma from './presets/luma/input'
import * as lyra from './presets/lyra/input'
import * as maia from './presets/maia/input'
import * as mira from './presets/mira/input'
import * as nova from './presets/nova/input'
import * as rhea from './presets/rhea/input'
import * as sera from './presets/sera/input'
import * as vega from './presets/vega/input'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Input } = preset
