import * as luma from './presets/luma/kbd'
import * as lyra from './presets/lyra/kbd'
import * as maia from './presets/maia/kbd'
import * as mira from './presets/mira/kbd'
import * as nova from './presets/nova/kbd'
import * as rhea from './presets/rhea/kbd'
import * as sera from './presets/sera/kbd'
import * as vega from './presets/vega/kbd'
import { createPresetProxy } from './preset-runtime'

const preset = createPresetProxy({ luma, lyra, maia, mira, nova, rhea, sera, vega })

export const { Kbd, KbdGroup } = preset
