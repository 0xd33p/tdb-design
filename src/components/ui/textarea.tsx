import * as luma from './presets/luma/textarea'
import * as lyra from './presets/lyra/textarea'
import * as maia from './presets/maia/textarea'
import * as mira from './presets/mira/textarea'
import * as nova from './presets/nova/textarea'
import * as rhea from './presets/rhea/textarea'
import * as sera from './presets/sera/textarea'
import * as vega from './presets/vega/textarea'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Textarea } = preset
