import * as luma from './presets/luma/separator'
import * as lyra from './presets/lyra/separator'
import * as maia from './presets/maia/separator'
import * as mira from './presets/mira/separator'
import * as nova from './presets/nova/separator'
import * as rhea from './presets/rhea/separator'
import * as sera from './presets/sera/separator'
import * as vega from './presets/vega/separator'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Separator } = preset
