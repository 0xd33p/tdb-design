import * as luma from './presets/luma/switch'
import * as lyra from './presets/lyra/switch'
import * as maia from './presets/maia/switch'
import * as mira from './presets/mira/switch'
import * as nova from './presets/nova/switch'
import * as rhea from './presets/rhea/switch'
import * as sera from './presets/sera/switch'
import * as vega from './presets/vega/switch'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Switch } = preset
