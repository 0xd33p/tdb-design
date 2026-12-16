import * as luma from './presets/luma/aspect-ratio'
import * as lyra from './presets/lyra/aspect-ratio'
import * as maia from './presets/maia/aspect-ratio'
import * as mira from './presets/mira/aspect-ratio'
import * as nova from './presets/nova/aspect-ratio'
import * as rhea from './presets/rhea/aspect-ratio'
import * as sera from './presets/sera/aspect-ratio'
import * as vega from './presets/vega/aspect-ratio'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { AspectRatio } = preset
