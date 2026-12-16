import * as luma from './presets/luma/slider'
import * as lyra from './presets/lyra/slider'
import * as maia from './presets/maia/slider'
import * as mira from './presets/mira/slider'
import * as nova from './presets/nova/slider'
import * as rhea from './presets/rhea/slider'
import * as sera from './presets/sera/slider'
import * as vega from './presets/vega/slider'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Slider } = preset
